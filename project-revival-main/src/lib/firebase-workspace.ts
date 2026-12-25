// Firestore data access layer for EduTrack AI with schema validation matching firebase-blueprint.json.
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import type { User as FirebaseUser } from "firebase/auth";

import { sampleBatches } from "@/data/batches";
import { sampleConsent } from "@/data/consent";
import type { Batch, ConsentRecord, SessionReport } from "@/data/types";
import { getFirebaseDb, handleFirestoreError, OperationType } from "./firebase";
import { DEFAULT_PRIVACY_SETTINGS, type AuditEvent, type PrivacySettings } from "./privacy";

const ID_RE = /^[a-zA-Z0-9_-]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function sanitizeId(raw: string, prefix = "item"): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
  return ID_RE.test(cleaned) && cleaned.length > 0 ? cleaned : `${prefix}-${Date.now()}`;
}

function clampStr(value: string, max: number, fallback: string): string {
  const trimmed = value.trim().slice(0, max);
  return trimmed.length > 0 ? trimmed : fallback;
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export type ProfileData = {
  uid: string;
  name: string;
  email: string;
  centre: string;
  role: "owner";
  photoUrl?: string;
};

export type WorkspaceSnapshot = {
  profile: ProfileData | null;
  batches: Batch[];
  consents: ConsentRecord[];
  sessions: SessionReport[];
  settings: PrivacySettings;
  events: AuditEvent[];
};

export async function ensureUserProfile(
  fbUser: FirebaseUser,
  overrides?: { name?: string; centre?: string },
): Promise<ProfileData> {
  const uid = fbUser.uid;
  const path = `users/${uid}`;
  const db = getFirebaseDb();
  const ref = doc(db, "users", uid);

  const fallbackProfile: ProfileData = {
    uid,
    name: clampStr(
      overrides?.name || fbUser.displayName || fbUser.email?.split("@")[0] || "Owner",
      100,
      "Owner",
    ),
    email: clampStr(fbUser.email || "user@example.com", 160, "user@example.com"),
    centre: clampStr(overrides?.centre || "Saraswati Coaching Classes", 120, "My Coaching Centre"),
    role: "owner",
    ...(fbUser.photoURL ? { photoUrl: fbUser.photoURL.slice(0, 500) } : {}),
  };

  let existing: ProfileData | null = null;
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      existing = {
        uid,
        name: typeof data["name"] === "string" ? data["name"] : fallbackProfile.name,
        email: typeof data["email"] === "string" ? data["email"] : fallbackProfile.email,
        centre: typeof data["centre"] === "string" ? data["centre"] : fallbackProfile.centre,
        role: "owner",
        ...(typeof data["photoUrl"] === "string" ? { photoUrl: data["photoUrl"] } : {}),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!fbUser.emailVerified) {
    return existing ?? fallbackProfile;
  }

  if (!existing) {
    try {
      await setDoc(ref, {
        ...fallbackProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return fallbackProfile;
  }

  const nextName = overrides?.name ? clampStr(overrides.name, 100, existing.name) : existing.name;
  const nextCentre = overrides?.centre
    ? clampStr(overrides.centre, 120, existing.centre)
    : existing.centre;
  const nextEmail = fallbackProfile.email;
  const nextPhoto = fbUser.photoURL ? fbUser.photoURL.slice(0, 500) : existing.photoUrl;

  if (
    nextName !== existing.name ||
    nextCentre !== existing.centre ||
    nextEmail !== existing.email ||
    (nextPhoto && nextPhoto !== existing.photoUrl)
  ) {
    const patch: Record<string, unknown> = {
      name: nextName,
      centre: nextCentre,
      email: nextEmail,
      updatedAt: serverTimestamp(),
      ...(nextPhoto ? { photoUrl: nextPhoto } : {}),
    };
    try {
      await updateDoc(ref, patch);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
    return {
      ...existing,
      name: nextName,
      centre: nextCentre,
      email: nextEmail,
      ...(nextPhoto ? { photoUrl: nextPhoto } : {}),
    };
  }

  return existing;
}

export async function loadWorkspace(uid: string): Promise<WorkspaceSnapshot> {
  const db = getFirebaseDb();

  let profile: ProfileData | null = null;
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (snap.exists()) {
      const data = snap.data();
      profile = {
        uid,
        name: String(data["name"] ?? "Owner"),
        email: String(data["email"] ?? ""),
        centre: String(data["centre"] ?? "My Coaching Centre"),
        role: "owner",
        ...(typeof data["photoUrl"] === "string" ? { photoUrl: data["photoUrl"] } : {}),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `users/${uid}`);
  }

  const batchesPath = `users/${uid}/batches`;
  let batches: Batch[] = [];
  try {
    const q = query(collection(db, batchesPath), where("ownerId", "==", uid), limit(100));
    const snap = await getDocs(q);
    batches = snap.docs.map((d) => {
      const v = d.data();
      return {
        id: String(v["id"] ?? d.id),
        name: String(v["name"] ?? ""),
        subject: String(v["subject"] ?? ""),
        classLevel: String(v["classLevel"] ?? ""),
        schedule: String(v["schedule"] ?? ""),
        teacher: String(v["teacher"] ?? ""),
        capacity: Number(v["capacity"] ?? 1),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, batchesPath);
  }

  const consentsPath = `users/${uid}/consents`;
  let consents: ConsentRecord[] = [];
  try {
    const q = query(collection(db, consentsPath), where("ownerId", "==", uid), limit(100));
    const snap = await getDocs(q);
    consents = snap.docs.map((d) => {
      const v = d.data();
      return {
        batchId: String(v["batchId"] ?? d.id),
        students: Number(v["students"] ?? 0),
        consents: Number(v["consents"] ?? 0),
        noticeSent: Boolean(v["noticeSent"]),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, consentsPath);
  }

  const sessionsPath = `users/${uid}/sessions`;
  let sessions: SessionReport[] = [];
  try {
    const q = query(collection(db, sessionsPath), where("ownerId", "==", uid), limit(100));
    const snap = await getDocs(q);
    sessions = snap.docs
      .map((d) => {
        const v = d.data();
        const rawAttention = Array.isArray(v["attention"]) ? v["attention"] : [];
        const source = v["source"];
        const createdAt = v["createdAt"] as { toMillis?: () => number } | undefined;
        return {
          sortMs: createdAt?.toMillis?.() ?? 0,
          report: {
            id: String(v["id"] ?? d.id),
            batchId: String(v["batchId"] ?? ""),
            date: String(v["date"] ?? ""),
            startMinute: Number(v["startMinute"] ?? 0),
            intervalSeconds: Number(v["intervalSeconds"] ?? 5),
            attention: rawAttention.map((item) => (typeof item === "number" ? item : null)),
            source: (source === "historical" || source === "sample"
              ? source
              : "live") as SessionReport["source"],
          },
        };
      })
      .sort((a, b) => b.sortMs - a.sortMs || b.report.date.localeCompare(a.report.date))
      .map((entry) => entry.report);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, sessionsPath);
  }

  const privacyPath = `users/${uid}/privacy/settings`;
  let settings: PrivacySettings = DEFAULT_PRIVACY_SETTINGS;
  try {
    const snap = await getDoc(doc(db, "users", uid, "privacy", "settings"));
    if (snap.exists()) {
      const v = snap.data();
      settings = {
        blurFaces: typeof v["blurFaces"] === "boolean" ? v["blurFaces"] : true,
        aggregateOnly: typeof v["aggregateOnly"] === "boolean" ? v["aggregateOnly"] : false,
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, privacyPath);
  }

  const auditPath = `users/${uid}/audit`;
  let events: AuditEvent[] = [];
  try {
    const q = query(collection(db, auditPath), where("ownerId", "==", uid), limit(100));
    const snap = await getDocs(q);
    events = snap.docs
      .map((d) => {
        const v = d.data();
        return {
          at: String(v["at"] ?? ""),
          action: String(v["action"] ?? ""),
          detail: String(v["detail"] ?? ""),
        };
      })
      .sort((a, b) => b.at.localeCompare(a.at));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, auditPath);
  }

  return { profile, batches, consents, sessions, settings, events };
}

export async function saveBatchToCloud(uid: string, batch: Batch, isNew?: boolean): Promise<Batch> {
  const id = sanitizeId(batch.id, "class");
  const normalized: Batch = {
    id,
    name: clampStr(batch.name, 120, "Untitled class"),
    subject: clampStr(batch.subject, 80, "General"),
    classLevel: clampStr(batch.classLevel, 60, "General"),
    schedule: clampStr(batch.schedule, 120, "TBD"),
    teacher: clampStr(batch.teacher, 100, "Instructor"),
    capacity: clampInt(batch.capacity, 1, 500),
  };
  const path = `users/${uid}/batches/${id}`;
  const ref = doc(getFirebaseDb(), "users", uid, "batches", id);

  try {
    let existsDoc = false;
    if (isNew === undefined) {
      existsDoc = (await getDoc(ref)).exists();
    } else {
      existsDoc = !isNew;
    }
    if (!existsDoc) {
      await setDoc(ref, {
        ...normalized,
        ownerId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        name: normalized.name,
        subject: normalized.subject,
        classLevel: normalized.classLevel,
        schedule: normalized.schedule,
        teacher: normalized.teacher,
        capacity: normalized.capacity,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.WRITE, path);
  }
  return normalized;
}

export async function deleteBatchFromCloud(uid: string, batchId: string): Promise<void> {
  const id = sanitizeId(batchId, "class");
  const path = `users/${uid}/batches/${id}`;
  try {
    await deleteDoc(doc(getFirebaseDb(), "users", uid, "batches", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveConsentToCloud(
  uid: string,
  record: ConsentRecord,
  fallbackBatch?: Batch,
): Promise<ConsentRecord> {
  const batchId = sanitizeId(record.batchId, "class");
  const students = clampInt(record.students, 0, 500);
  const normalized: ConsentRecord = {
    batchId,
    students,
    consents: clampInt(record.consents, 0, students),
    noticeSent: Boolean(record.noticeSent),
  };
  const db = getFirebaseDb();
  const batchRef = doc(db, "users", uid, "batches", batchId);
  const consentRef = doc(db, "users", uid, "consents", batchId);
  const path = `users/${uid}/consents/${batchId}`;

  try {
    // Ensure referenced batch exists before creating a consent document.
    if (fallbackBatch && !(await getDoc(batchRef)).exists()) {
      await saveBatchToCloud(uid, fallbackBatch, true);
    }
    const existing = await getDoc(consentRef);
    if (!existing.exists()) {
      await setDoc(consentRef, {
        ...normalized,
        ownerId: uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(consentRef, {
        students: normalized.students,
        consents: normalized.consents,
        noticeSent: normalized.noticeSent,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
  return normalized;
}

export async function saveSessionToCloud(
  uid: string,
  session: SessionReport,
  fallbackBatch?: Batch,
): Promise<SessionReport> {
  const id = sanitizeId(session.id, "session");
  const batchId = sanitizeId(session.batchId, "class");
  const date = DATE_RE.test(session.date) ? session.date : new Date().toISOString().slice(0, 10);
  const boundedAttention = session.attention
    .slice(0, 2000)
    .map((sample) =>
      typeof sample === "number" && Number.isFinite(sample)
        ? Math.min(100, Math.max(0, Math.round(sample * 10) / 10))
        : null,
    );
  if (boundedAttention.length === 0) {
    boundedAttention.push(null);
  }

  const normalized: SessionReport = {
    id,
    batchId,
    date,
    startMinute: clampInt(session.startMinute, 0, 1439),
    intervalSeconds: clampInt(session.intervalSeconds, 1, 600),
    attention: boundedAttention,
    source: session.source,
  };

  const db = getFirebaseDb();
  const path = `users/${uid}/sessions/${id}`;
  try {
    const batchRef = doc(db, "users", uid, "batches", batchId);
    if (fallbackBatch && !(await getDoc(batchRef)).exists()) {
      await saveBatchToCloud(uid, fallbackBatch, true);
    }
    await setDoc(doc(db, "users", uid, "sessions", id), {
      ...normalized,
      ownerId: uid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
  return normalized;
}

export async function deleteSessionFromCloud(uid: string, sessionId: string): Promise<void> {
  const id = sanitizeId(sessionId, "session");
  const path = `users/${uid}/sessions/${id}`;
  try {
    await deleteDoc(doc(getFirebaseDb(), "users", uid, "sessions", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePrivacySettingsToCloud(
  uid: string,
  settings: PrivacySettings,
): Promise<void> {
  const path = `users/${uid}/privacy/settings`;
  const ref = doc(getFirebaseDb(), "users", uid, "privacy", "settings");
  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        blurFaces: Boolean(settings.blurFaces),
        aggregateOnly: Boolean(settings.aggregateOnly),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        blurFaces: Boolean(settings.blurFaces),
        aggregateOnly: Boolean(settings.aggregateOnly),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function appendAuditEventToCloud(uid: string, event: AuditEvent): Promise<void> {
  const id = sanitizeId(`evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, "evt");
  const path = `users/${uid}/audit/${id}`;
  try {
    await setDoc(doc(getFirebaseDb(), "users", uid, "audit", id), {
      id,
      ownerId: uid,
      at: clampStr(event.at, 40, new Date().toISOString()),
      action: clampStr(event.action, 100, "Event"),
      detail: clampStr(event.detail, 300, "Recorded"),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function seedStarterClassesInCloud(uid: string): Promise<{
  batches: Batch[];
  consents: ConsentRecord[];
}> {
  const batches: Batch[] = [];
  for (const b of sampleBatches) {
    batches.push(await saveBatchToCloud(uid, b));
  }
  const consents: ConsentRecord[] = [];
  for (const c of sampleConsent) {
    const batch = batches.find((item) => item.id === c.batchId);
    consents.push(await saveConsentToCloud(uid, c, batch));
  }
  return { batches, consents };
}
