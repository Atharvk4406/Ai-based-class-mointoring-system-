// Privacy settings, consent records, and append-only audit trail synced with Firestore.
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { sampleConsent } from "@/data/consent";
import type { Batch, ConsentRecord } from "@/data/types";
import { currentUser, isVerifiedUser } from "./auth-store";
import { getBatchesSnapshot } from "./batch-store";
import { isQuotaError } from "./firebase";
import {
  appendAuditEventToCloud,
  saveConsentToCloud,
  savePrivacySettingsToCloud,
} from "./firebase-workspace";
import { load, save } from "./local-store";
import { DEFAULT_PRIVACY_SETTINGS, type AuditEvent, type PrivacySettings } from "./privacy";

type PrivacyState = {
  settings: PrivacySettings;
  consent: ConsentRecord[];
  events: AuditEvent[];
};

const initialState: PrivacyState = {
  settings: DEFAULT_PRIVACY_SETTINGS,
  consent: sampleConsent,
  events: [],
};
const KEY = "edutrack.privacy";
let state = load<PrivacyState>(KEY, initialState);
const listeners = new Set<() => void>();

function emit() {
  save(KEY, state);
  listeners.forEach((listener) => listener());
}

function update(next: Partial<PrivacyState>, action: string, detail: string) {
  const event: AuditEvent = { at: new Date().toISOString(), action, detail };
  state = { ...state, ...next, events: [event, ...state.events].slice(0, 200) };
  emit();

  const user = currentUser();
  if (user && isVerifiedUser()) {
    void appendAuditEventToCloud(user.uid, event).catch(() => undefined);
  }
}

export function hydratePrivacy(next: PrivacyState): void {
  state = {
    settings: next.settings,
    consent: next.consent,
    events: next.events,
  };
  emit();
}

export function resetPrivacy(): void {
  state = initialState;
  emit();
}

/** Adds a line to the audit trail without changing anything else. */
export function recordAudit(action: string, detail: string): void {
  update({}, action, detail);
}

export function setPrivacySetting(key: keyof PrivacySettings, value: boolean): void {
  const name = key === "blurFaces" ? "Face blurring" : "Per-student tracking disabled";
  const nextSettings = { ...state.settings, [key]: value };
  update({ settings: nextSettings }, "Safeguard changed", `${name}: ${value ? "on" : "off"}`);

  const user = currentUser();
  if (user && isVerifiedUser()) {
    void savePrivacySettingsToCloud(user.uid, nextSettings).catch((error) => {
      toast.error(
        isQuotaError(error)
          ? "Database daily quota reached. Settings kept locally."
          : "Could not sync privacy settings to database.",
      );
    });
  }
}

export function logConsent(
  batchId: string,
  className: string,
  consents: number,
  noticeSent: boolean,
  batchCapacity?: number,
): void {
  const matchedBatch: Batch | undefined = getBatchesSnapshot().find((b) => b.id === batchId);
  const found = state.consent.some((record) => record.batchId === batchId);
  const targetStudents = Math.max(
    0,
    Math.round(batchCapacity ?? matchedBatch?.capacity ?? consents),
  );
  const consentList = (
    found
      ? state.consent
      : [...state.consent, { batchId, students: targetStudents, consents: 0, noticeSent: false }]
  ).map((record) =>
    record.batchId === batchId
      ? {
          ...record,
          students: found ? Math.max(record.students, Math.round(consents)) : targetStudents,
          consents: Math.min(
            Math.max(0, Math.round(consents)),
            found ? Math.max(record.students, Math.round(consents)) : targetStudents,
          ),
          noticeSent,
        }
      : record,
  );
  const saved = consentList.find((record) => record.batchId === batchId);
  update(
    { consent: consentList },
    "Consent logged",
    `${className}: ${saved?.consents ?? 0} of ${saved?.students ?? 0}, notice ${noticeSent ? "sent" : "not sent"}`,
  );

  const user = currentUser();
  if (saved && user && isVerifiedUser()) {
    void saveConsentToCloud(user.uid, saved, matchedBatch).catch((error) => {
      toast.error(
        isQuotaError(error)
          ? "Database daily quota reached. Consent kept locally."
          : "Could not save consent record to database.",
      );
    });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePrivacyState(): PrivacyState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}
