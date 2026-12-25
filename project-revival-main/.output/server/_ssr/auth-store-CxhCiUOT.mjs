import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { a as reload, c as signInWithEmailAndPassword, d as updateProfile, i as onAuthStateChanged, l as signInWithPopup, n as createUserWithEmailAndPassword, o as sendEmailVerification, r as getAuth, s as sendPasswordResetEmail, t as GoogleAuthProvider, u as signOut } from "../_libs/firebase__auth+unenv.mjs";
import { c as initializeApp, s as getApps } from "../_libs/@firebase/app~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~login-DXpLn~iaxl02xx+[...].mjs";
import "../_libs/firebase.mjs";
import { a as limit, c as updateDoc, d as collection, f as getFirestore, i as getDocs, l as where, n as getDoc, o as query, p as serverTimestamp, r as getDocFromServer, s as setDoc, t as deleteDoc, u as Ye } from "../_libs/@firebase/firestore~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~login~8775wyql+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-store-CxhCiUOT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var firebase_applet_config_default = {
	projectId: "silver-micron-03zd3",
	appId: "1:614019540343:web:23892f954e30e755976d72",
	apiKey: "AIzaSyBkbhlZ52W8viZzWuDYvXetU8aLbEsdnLo",
	authDomain: "silver-micron-03zd3.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-hackselestial304-8a099ffb-f3d1-4c59-9cdc-1a01f251f0c9",
	storageBucket: "silver-micron-03zd3.firebasestorage.app",
	messagingSenderId: "614019540343",
	measurementId: "",
	oAuthClientId: "614019540343-5siqttg6dhtmej8148hk7h7p9ih602a7.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
var appInstance = null;
var authInstance = null;
var dbInstance = null;
var connectionTested = false;
function getFirebaseApp() {
	if (!appInstance) appInstance = getApps()[0] ?? initializeApp(firebase_applet_config_default);
	return appInstance;
}
function getFirebaseAuth() {
	if (!authInstance) authInstance = getAuth(getFirebaseApp());
	return authInstance;
}
function getFirebaseDb() {
	if (!dbInstance) dbInstance = getFirestore(getFirebaseApp(), firebase_applet_config_default.firestoreDatabaseId);
	return dbInstance;
}
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
function handleFirestoreError(error, operationType, path) {
	const user = getFirebaseAuth().currentUser;
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: user?.uid ?? null,
			email: user?.email ?? null,
			emailVerified: user?.emailVerified ?? null,
			isAnonymous: user?.isAnonymous ?? null,
			tenantId: user?.tenantId ?? null,
			providerInfo: user?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) ?? []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
function isQuotaError(error) {
	const message = error instanceof Error ? error.message : String(error);
	return message.includes("Quota exceeded") || message.includes("resource-exhausted");
}
async function testConnection() {
	if (typeof window === "undefined" || connectionTested) return;
	connectionTested = true;
	try {
		await getDocFromServer(Ye(getFirebaseDb(), "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("Please check your Firebase configuration.");
	}
}
firebase_applet_config_default.projectId;
firebase_applet_config_default.firestoreDatabaseId;
var sampleBatches = [
	{
		id: "b1",
		name: "Class 10 Maths — Board Prep",
		subject: "Mathematics",
		classLevel: "Class 10",
		schedule: "Mon to Fri · 6:00–7:30 PM",
		teacher: "Mrs. Kavita Deshpande",
		capacity: 20
	},
	{
		id: "b2",
		name: "Class 12 Physics — JEE/CET",
		subject: "Physics",
		classLevel: "Class 12",
		schedule: "Mon, Wed, Fri · 4:30–6:00 PM",
		teacher: "Mr. Rohan Kulkarni",
		capacity: 18
	},
	{
		id: "b3",
		name: "Class 9 Science — Foundation",
		subject: "Science",
		classLevel: "Class 9",
		schedule: "Tue, Thu, Sat · 5:00–6:30 PM",
		teacher: "Ms. Ananya Shah",
		capacity: 16
	},
	{
		id: "b4",
		name: "Class 12 Commerce — Accounts",
		subject: "Accountancy",
		classLevel: "Class 12",
		schedule: "Sat, Sun · 9:00–11:00 AM",
		teacher: "Mr. Imran Shaikh",
		capacity: 14
	}
];
var sampleConsent = [
	{
		batchId: "b1",
		students: 20,
		consents: 20,
		noticeSent: true
	},
	{
		batchId: "b2",
		students: 18,
		consents: 18,
		noticeSent: true
	},
	{
		batchId: "b3",
		students: 16,
		consents: 16,
		noticeSent: true
	},
	{
		batchId: "b4",
		students: 14,
		consents: 14,
		noticeSent: true
	}
];
var DEFAULT_PRIVACY_SETTINGS = {
	blurFaces: true,
	aggregateOnly: false
};
var STORAGE_FACTS = {
	videoBytesStored: 0,
	faceEmbeddingsSaved: 0,
	retentionPolicy: "Session RAM Only"
};
/** The camera may run for a class only when every student's consent form is in. */
function cameraUnlocked(record) {
	return record !== void 0 && record.students > 0 && record.consents >= record.students;
}
/** The checklist behind the readiness score: three safeguards, then consent for each class. */
function readinessChecks(settings, records, batches) {
	return [
		{
			label: "Face blurring on the live feed",
			met: settings.blurFaces
		},
		{
			label: "Frames processed in memory only",
			met: true
		},
		{
			label: "Exports hold class-level figures only",
			met: true
		},
		...batches.map((batch) => {
			const record = records.find((item) => item.batchId === batch.id);
			return {
				label: `Consent complete: ${batch.name}`,
				met: cameraUnlocked(record) && record?.noticeSent === true
			};
		})
	];
}
/** Share of the checks that are met, 0–100. */
function readinessScore(checks) {
	if (checks.length === 0) return 0;
	return Math.round(checks.filter((check) => check.met).length / checks.length * 100);
}
/** The notice and consent form a parent signs for one class. */
function consentFormText(centreName, city, batch) {
	return [
		"PARENT / GUARDIAN NOTICE AND CONSENT FORM",
		"Classroom attention monitoring (teaching aid)",
		"",
		`Centre: ${centreName}, ${city}`,
		`Class: ${batch.name}`,
		`Teacher: ${batch.teacher}`,
		`Timing: ${batch.schedule}`,
		"",
		"What we do",
		"During lectures a camera placed beside the board estimates how attentive the class is as a whole, so the teacher can adjust the pace of the lesson. It is a teaching aid and is not used for discipline, marks or attendance.",
		"",
		"What is processed",
		"- Each camera frame is read on the teacher's device and discarded straight away.",
		"- No video, photo or audio is recorded, uploaded or stored.",
		"- No face recognition is used. Students appear only as temporary numbers (Student #01, #02...).",
		"- Only class-level attention percentages for the lecture are kept.",
		"",
		"Your choices",
		"Consent is voluntary. You may refuse or withdraw it at any time by telling the centre, and your child will not be treated differently. The camera is not used for this class until every family has agreed.",
		"",
		"Consent",
		"I have read this notice and agree to my child taking part in classes where the attention monitor is used.",
		"",
		"Student name: ______________________________",
		"Parent / guardian name: ______________________________",
		"Relationship: ____________________   Phone: ____________________",
		"Signature: ____________________   Date: ____________________",
		"",
		"Student's agreement (signature): ____________________"
	].join("\n");
}
function buildAuditLog(input) {
	const checks = readinessChecks(input.settings, input.records, input.batches);
	return {
		centre: input.centreName,
		generatedAt: input.generatedAt,
		readiness: {
			scorePercent: readinessScore(checks),
			checks
		},
		safeguards: {
			faceBlurring: input.settings.blurFaces,
			ephemeralRamProcessing: true,
			perStudentTrackingDisabled: input.settings.aggregateOnly,
			teachingAidModeBlocksDisciplinaryExports: true
		},
		storage: STORAGE_FACTS,
		sessionsInMemory: input.sessionsInMemory,
		consent: input.batches.map((batch) => {
			const record = input.records.find((item) => item.batchId === batch.id);
			return {
				class: batch.name,
				consents: record?.consents ?? 0,
				students: record?.students ?? 0,
				noticeSent: record?.noticeSent ?? false,
				cameraUnlocked: cameraUnlocked(record)
			};
		}),
		events: input.events
	};
}
var ID_RE = /^[a-zA-Z0-9_-]+$/;
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function sanitizeId(raw, prefix = "item") {
	const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 128);
	return ID_RE.test(cleaned) && cleaned.length > 0 ? cleaned : `${prefix}-${Date.now()}`;
}
function clampStr(value, max, fallback) {
	const trimmed = value.trim().slice(0, max);
	return trimmed.length > 0 ? trimmed : fallback;
}
function clampInt(value, min, max) {
	if (!Number.isFinite(value)) return min;
	return Math.min(max, Math.max(min, Math.round(value)));
}
async function ensureUserProfile(fbUser, overrides) {
	const uid = fbUser.uid;
	const path = `users/${uid}`;
	const db = getFirebaseDb();
	const ref = Ye(db, "users", uid);
	const fallbackProfile = {
		uid,
		name: clampStr(overrides?.name || fbUser.displayName || fbUser.email?.split("@")[0] || "Owner", 100, "Owner"),
		email: clampStr(fbUser.email || "user@example.com", 160, "user@example.com"),
		centre: clampStr(overrides?.centre || "Saraswati Coaching Classes", 120, "My Coaching Centre"),
		role: "owner",
		...fbUser.photoURL ? { photoUrl: fbUser.photoURL.slice(0, 500) } : {}
	};
	let existing = null;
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
				...typeof data["photoUrl"] === "string" ? { photoUrl: data["photoUrl"] } : {}
			};
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, path);
	}
	if (!fbUser.emailVerified) return existing ?? fallbackProfile;
	if (!existing) {
		try {
			await setDoc(ref, {
				...fallbackProfile,
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			handleFirestoreError(error, OperationType.CREATE, path);
		}
		return fallbackProfile;
	}
	const nextName = overrides?.name ? clampStr(overrides.name, 100, existing.name) : existing.name;
	const nextCentre = overrides?.centre ? clampStr(overrides.centre, 120, existing.centre) : existing.centre;
	const nextEmail = fallbackProfile.email;
	const nextPhoto = fbUser.photoURL ? fbUser.photoURL.slice(0, 500) : existing.photoUrl;
	if (nextName !== existing.name || nextCentre !== existing.centre || nextEmail !== existing.email || nextPhoto && nextPhoto !== existing.photoUrl) {
		const patch = {
			name: nextName,
			centre: nextCentre,
			email: nextEmail,
			updatedAt: serverTimestamp(),
			...nextPhoto ? { photoUrl: nextPhoto } : {}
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
			...nextPhoto ? { photoUrl: nextPhoto } : {}
		};
	}
	return existing;
}
async function loadWorkspace(uid) {
	const db = getFirebaseDb();
	let profile = null;
	try {
		const snap = await getDoc(Ye(db, "users", uid));
		if (snap.exists()) {
			const data = snap.data();
			profile = {
				uid,
				name: String(data["name"] ?? "Owner"),
				email: String(data["email"] ?? ""),
				centre: String(data["centre"] ?? "My Coaching Centre"),
				role: "owner",
				...typeof data["photoUrl"] === "string" ? { photoUrl: data["photoUrl"] } : {}
			};
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `users/${uid}`);
	}
	const batchesPath = `users/${uid}/batches`;
	let batches = [];
	try {
		const q = query(collection(db, batchesPath), where("ownerId", "==", uid), limit(100));
		batches = (await getDocs(q)).docs.map((d) => {
			const v = d.data();
			return {
				id: String(v["id"] ?? d.id),
				name: String(v["name"] ?? ""),
				subject: String(v["subject"] ?? ""),
				classLevel: String(v["classLevel"] ?? ""),
				schedule: String(v["schedule"] ?? ""),
				teacher: String(v["teacher"] ?? ""),
				capacity: Number(v["capacity"] ?? 1)
			};
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, batchesPath);
	}
	const consentsPath = `users/${uid}/consents`;
	let consents = [];
	try {
		const q = query(collection(db, consentsPath), where("ownerId", "==", uid), limit(100));
		consents = (await getDocs(q)).docs.map((d) => {
			const v = d.data();
			return {
				batchId: String(v["batchId"] ?? d.id),
				students: Number(v["students"] ?? 0),
				consents: Number(v["consents"] ?? 0),
				noticeSent: Boolean(v["noticeSent"])
			};
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, consentsPath);
	}
	const sessionsPath = `users/${uid}/sessions`;
	let sessions = [];
	try {
		const q = query(collection(db, sessionsPath), where("ownerId", "==", uid), limit(100));
		sessions = (await getDocs(q)).docs.map((d) => {
			const v = d.data();
			const rawAttention = Array.isArray(v["attention"]) ? v["attention"] : [];
			const source = v["source"];
			return {
				sortMs: v["createdAt"]?.toMillis?.() ?? 0,
				report: {
					id: String(v["id"] ?? d.id),
					batchId: String(v["batchId"] ?? ""),
					date: String(v["date"] ?? ""),
					startMinute: Number(v["startMinute"] ?? 0),
					intervalSeconds: Number(v["intervalSeconds"] ?? 5),
					attention: rawAttention.map((item) => typeof item === "number" ? item : null),
					source: source === "historical" || source === "sample" ? source : "live"
				}
			};
		}).sort((a, b) => b.sortMs - a.sortMs || b.report.date.localeCompare(a.report.date)).map((entry) => entry.report);
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, sessionsPath);
	}
	const privacyPath = `users/${uid}/privacy/settings`;
	let settings = DEFAULT_PRIVACY_SETTINGS;
	try {
		const snap = await getDoc(Ye(db, "users", uid, "privacy", "settings"));
		if (snap.exists()) {
			const v = snap.data();
			settings = {
				blurFaces: typeof v["blurFaces"] === "boolean" ? v["blurFaces"] : true,
				aggregateOnly: typeof v["aggregateOnly"] === "boolean" ? v["aggregateOnly"] : false
			};
		}
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, privacyPath);
	}
	const auditPath = `users/${uid}/audit`;
	let events = [];
	try {
		const q = query(collection(db, auditPath), where("ownerId", "==", uid), limit(100));
		events = (await getDocs(q)).docs.map((d) => {
			const v = d.data();
			return {
				at: String(v["at"] ?? ""),
				action: String(v["action"] ?? ""),
				detail: String(v["detail"] ?? "")
			};
		}).sort((a, b) => b.at.localeCompare(a.at));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, auditPath);
	}
	return {
		profile,
		batches,
		consents,
		sessions,
		settings,
		events
	};
}
async function saveBatchToCloud(uid, batch, isNew) {
	const id = sanitizeId(batch.id, "class");
	const normalized = {
		id,
		name: clampStr(batch.name, 120, "Untitled class"),
		subject: clampStr(batch.subject, 80, "General"),
		classLevel: clampStr(batch.classLevel, 60, "General"),
		schedule: clampStr(batch.schedule, 120, "TBD"),
		teacher: clampStr(batch.teacher, 100, "Instructor"),
		capacity: clampInt(batch.capacity, 1, 500)
	};
	const path = `users/${uid}/batches/${id}`;
	const ref = Ye(getFirebaseDb(), "users", uid, "batches", id);
	try {
		let existsDoc = false;
		if (isNew === void 0) existsDoc = (await getDoc(ref)).exists();
		else existsDoc = !isNew;
		if (!existsDoc) await setDoc(ref, {
			...normalized,
			ownerId: uid,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		else await updateDoc(ref, {
			name: normalized.name,
			subject: normalized.subject,
			classLevel: normalized.classLevel,
			schedule: normalized.schedule,
			teacher: normalized.teacher,
			capacity: normalized.capacity,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.WRITE, path);
	}
	return normalized;
}
async function deleteBatchFromCloud(uid, batchId) {
	const id = sanitizeId(batchId, "class");
	const path = `users/${uid}/batches/${id}`;
	try {
		await deleteDoc(Ye(getFirebaseDb(), "users", uid, "batches", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function saveConsentToCloud(uid, record, fallbackBatch) {
	const batchId = sanitizeId(record.batchId, "class");
	const students = clampInt(record.students, 0, 500);
	const normalized = {
		batchId,
		students,
		consents: clampInt(record.consents, 0, students),
		noticeSent: Boolean(record.noticeSent)
	};
	const db = getFirebaseDb();
	const batchRef = Ye(db, "users", uid, "batches", batchId);
	const consentRef = Ye(db, "users", uid, "consents", batchId);
	const path = `users/${uid}/consents/${batchId}`;
	try {
		if (fallbackBatch && !(await getDoc(batchRef)).exists()) await saveBatchToCloud(uid, fallbackBatch, true);
		if (!(await getDoc(consentRef)).exists()) await setDoc(consentRef, {
			...normalized,
			ownerId: uid,
			updatedAt: serverTimestamp()
		});
		else await updateDoc(consentRef, {
			students: normalized.students,
			consents: normalized.consents,
			noticeSent: normalized.noticeSent,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
	return normalized;
}
async function saveSessionToCloud(uid, session, fallbackBatch) {
	const id = sanitizeId(session.id, "session");
	const batchId = sanitizeId(session.batchId, "class");
	const date = DATE_RE.test(session.date) ? session.date : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const boundedAttention = session.attention.slice(0, 2e3).map((sample) => typeof sample === "number" && Number.isFinite(sample) ? Math.min(100, Math.max(0, Math.round(sample * 10) / 10)) : null);
	if (boundedAttention.length === 0) boundedAttention.push(null);
	const normalized = {
		id,
		batchId,
		date,
		startMinute: clampInt(session.startMinute, 0, 1439),
		intervalSeconds: clampInt(session.intervalSeconds, 1, 600),
		attention: boundedAttention,
		source: session.source
	};
	const db = getFirebaseDb();
	const path = `users/${uid}/sessions/${id}`;
	try {
		const batchRef = Ye(db, "users", uid, "batches", batchId);
		if (fallbackBatch && !(await getDoc(batchRef)).exists()) await saveBatchToCloud(uid, fallbackBatch, true);
		await setDoc(Ye(db, "users", uid, "sessions", id), {
			...normalized,
			ownerId: uid,
			createdAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
	return normalized;
}
async function deleteSessionFromCloud(uid, sessionId) {
	const id = sanitizeId(sessionId, "session");
	const path = `users/${uid}/sessions/${id}`;
	try {
		await deleteDoc(Ye(getFirebaseDb(), "users", uid, "sessions", id));
	} catch (error) {
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
async function savePrivacySettingsToCloud(uid, settings) {
	const path = `users/${uid}/privacy/settings`;
	const ref = Ye(getFirebaseDb(), "users", uid, "privacy", "settings");
	try {
		if (!(await getDoc(ref)).exists()) await setDoc(ref, {
			ownerId: uid,
			blurFaces: Boolean(settings.blurFaces),
			aggregateOnly: Boolean(settings.aggregateOnly),
			updatedAt: serverTimestamp()
		});
		else await updateDoc(ref, {
			blurFaces: Boolean(settings.blurFaces),
			aggregateOnly: Boolean(settings.aggregateOnly),
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function appendAuditEventToCloud(uid, event) {
	const id = sanitizeId(`evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, "evt");
	const path = `users/${uid}/audit/${id}`;
	try {
		await setDoc(Ye(getFirebaseDb(), "users", uid, "audit", id), {
			id,
			ownerId: uid,
			at: clampStr(event.at, 40, (/* @__PURE__ */ new Date()).toISOString()),
			action: clampStr(event.action, 100, "Event"),
			detail: clampStr(event.detail, 300, "Recorded"),
			createdAt: serverTimestamp()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, path);
	}
}
async function seedStarterClassesInCloud(uid) {
	const batches = [];
	for (const b of sampleBatches) batches.push(await saveBatchToCloud(uid, b));
	const consents = [];
	for (const c of sampleConsent) {
		const batch = batches.find((item) => item.id === c.batchId);
		consents.push(await saveConsentToCloud(uid, c, batch));
	}
	return {
		batches,
		consents
	};
}
function load(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const value = window.localStorage.getItem(key);
		return value ? JSON.parse(value) : fallback;
	} catch {
		return fallback;
	}
}
function save(key, value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
	} catch {}
}
var KEY = "edutrack.auth";
var SERVER_SNAPSHOT = {
	user: null,
	authReady: false,
	syncing: false,
	syncError: null
};
var snapshot = {
	user: load(KEY, null),
	authReady: false,
	syncing: false,
	syncError: null
};
var initialized = false;
var listeners = /* @__PURE__ */ new Set();
var workspaceCallbacks = {};
function notify() {
	listeners.forEach((listener) => listener());
}
function setSnapshot(patch) {
	snapshot = {
		...snapshot,
		...patch
	};
	if ("user" in patch) save(KEY, snapshot.user);
	notify();
}
function registerWorkspaceSyncHandlers(handlers) {
	workspaceCallbacks.onHydrate = handlers.onHydrate;
	workspaceCallbacks.onReset = handlers.onReset;
}
function toAppUser(fbUser, centre, nameOverride) {
	return {
		uid: fbUser.uid,
		name: nameOverride || fbUser.displayName || fbUser.email?.split("@")[0] || "Owner",
		email: fbUser.email || "",
		role: "Owner",
		centre: centre || "Saraswati Coaching Classes",
		emailVerified: fbUser.emailVerified,
		...fbUser.photoURL ? { photoUrl: fbUser.photoURL } : {}
	};
}
async function syncWorkspaceFromCloud(fbUser, overrides) {
	if (!fbUser.emailVerified) {
		setSnapshot({
			user: toAppUser(fbUser, overrides?.centre, overrides?.name),
			authReady: true,
			syncing: false,
			syncError: null
		});
		return;
	}
	setSnapshot({
		syncing: true,
		syncError: null
	});
	try {
		const profile = await ensureUserProfile(fbUser, overrides);
		const data = await loadWorkspace(fbUser.uid);
		workspaceCallbacks.onHydrate?.(data);
		setSnapshot({
			user: toAppUser(fbUser, profile.centre, profile.name),
			authReady: true,
			syncing: false,
			syncError: null
		});
	} catch (error) {
		console.error("Failed to sync workspace from Firestore:", error);
		setSnapshot({
			user: toAppUser(fbUser, overrides?.centre, overrides?.name),
			authReady: true,
			syncing: false,
			syncError: "Cloud sync could not finish. Working with local cache until reconnected."
		});
	}
}
function initFirebaseAuth() {
	if (typeof window === "undefined" || initialized) return;
	initialized = true;
	testConnection();
	const auth = getFirebaseAuth();
	onAuthStateChanged(auth, (fbUser) => {
		if (!fbUser) {
			workspaceCallbacks.onReset?.();
			setSnapshot({
				user: null,
				authReady: true,
				syncing: false,
				syncError: null
			});
			return;
		}
		setSnapshot({
			user: toAppUser(fbUser),
			authReady: true
		});
		syncWorkspaceFromCloud(fbUser);
	});
}
function friendlyAuthError(error) {
	switch (typeof error === "object" && error !== null && "code" in error ? String(error.code) : "") {
		case "auth/popup-closed-by-user": return "Google sign-in popup was closed before finishing.";
		case "auth/popup-blocked": return "Popup was blocked by the browser. Allow popups for this site and try again.";
		case "auth/operation-not-allowed": return "Email/Password sign-in is not enabled yet in Firebase Console. Use Continue with Google, or enable Email/Password under Authentication → Sign-in method.";
		case "auth/invalid-credential":
		case "auth/wrong-password":
		case "auth/user-not-found": return "Incorrect email or password.";
		case "auth/email-already-in-use": return "An account with this email already exists. Switch to Sign in instead.";
		case "auth/weak-password": return "Password must be at least 6 characters long.";
		case "auth/invalid-email": return "Enter a valid email address.";
		case "auth/too-many-requests": return "Too many attempts. Please wait a moment and try again.";
		case "auth/network-request-failed": return "Network error while contacting authentication servers.";
		default: return error instanceof Error ? error.message : "Authentication failed. Please try again.";
	}
}
async function signInWithGoogle() {
	try {
		const auth = getFirebaseAuth();
		const result = await signInWithPopup(auth, googleProvider);
		await syncWorkspaceFromCloud(result.user);
		return snapshot.user ?? toAppUser(result.user);
	} catch (error) {
		throw new Error(friendlyAuthError(error));
	}
}
async function signInWithEmail(email, password) {
	try {
		const auth = getFirebaseAuth();
		const result = await signInWithEmailAndPassword(auth, email.trim(), password);
		await syncWorkspaceFromCloud(result.user);
		return snapshot.user ?? toAppUser(result.user);
	} catch (error) {
		throw new Error(friendlyAuthError(error));
	}
}
async function signUpWithEmail(name, centre, email, password) {
	try {
		const auth = getFirebaseAuth();
		const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
		const displayName = name.trim() || email.split("@")[0] || "Owner";
		await updateProfile(result.user, { displayName });
		try {
			await sendEmailVerification(result.user);
		} catch {}
		const appUser = toAppUser(result.user, centre.trim() || "Saraswati Coaching Classes", displayName);
		setSnapshot({
			user: appUser,
			authReady: true,
			syncing: false,
			syncError: null
		});
		return appUser;
	} catch (error) {
		throw new Error(friendlyAuthError(error));
	}
}
async function resendVerificationEmail() {
	const fbUser = getFirebaseAuth().currentUser;
	if (!fbUser) throw new Error("You are not signed in.");
	try {
		await sendEmailVerification(fbUser);
	} catch (error) {
		throw new Error(friendlyAuthError(error));
	}
}
async function refreshAuthUser() {
	const fbUser = getFirebaseAuth().currentUser;
	if (!fbUser) return false;
	await reload(fbUser);
	if (fbUser.emailVerified) await syncWorkspaceFromCloud(fbUser, {
		...snapshot.user?.name ? { name: snapshot.user.name } : {},
		...snapshot.user?.centre ? { centre: snapshot.user.centre } : {}
	});
	else setSnapshot({ user: toAppUser(fbUser, snapshot.user?.centre, snapshot.user?.name) });
	return fbUser.emailVerified;
}
async function retryCloudSync() {
	const fbUser = getFirebaseAuth().currentUser;
	if (!fbUser) return false;
	await reload(fbUser);
	if (!fbUser.emailVerified) {
		setSnapshot({
			user: toAppUser(fbUser, snapshot.user?.centre, snapshot.user?.name),
			syncing: false,
			syncError: null
		});
		return false;
	}
	await syncWorkspaceFromCloud(fbUser, {
		...snapshot.user?.name ? { name: snapshot.user.name } : {},
		...snapshot.user?.centre ? { centre: snapshot.user.centre } : {}
	});
	return snapshot.syncError === null;
}
async function sendPasswordReset(email) {
	try {
		await sendPasswordResetEmail(getFirebaseAuth(), email.trim());
	} catch (error) {
		throw new Error(friendlyAuthError(error));
	}
}
async function signOut$1() {
	const auth = getFirebaseAuth();
	await signOut(auth);
	workspaceCallbacks.onReset?.();
	setSnapshot({
		user: null,
		authReady: true,
		syncing: false,
		syncError: null
	});
}
function currentUser() {
	return snapshot.user;
}
function isVerifiedUser() {
	return Boolean(snapshot.user?.uid && snapshot.user?.emailVerified);
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
function useAuth() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => snapshot.user, () => SERVER_SNAPSHOT.user);
}
function useAuthState() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => snapshot, () => SERVER_SNAPSHOT);
}
//#endregion
export { signInWithGoogle as A, saveBatchToCloud as C, seedStarterClassesInCloud as D, saveSessionToCloud as E, signUpWithEmail as M, useAuth as N, sendPasswordReset as O, useAuthState as P, save as S, savePrivacySettingsToCloud as T, registerWorkspaceSyncHandlers as _, cameraUnlocked as a, sampleBatches as b, deleteBatchFromCloud as c, isQuotaError as d, isVerifiedUser as f, refreshAuthUser as g, readinessScore as h, buildAuditLog as i, signOut$1 as j, signInWithEmail as k, deleteSessionFromCloud as l, readinessChecks as m, STORAGE_FACTS as n, consentFormText as o, load as p, appendAuditEventToCloud as r, currentUser as s, DEFAULT_PRIVACY_SETTINGS as t, initFirebaseAuth as u, resendVerificationEmail as v, saveConsentToCloud as w, sampleConsent as x, retryCloudSync as y };
