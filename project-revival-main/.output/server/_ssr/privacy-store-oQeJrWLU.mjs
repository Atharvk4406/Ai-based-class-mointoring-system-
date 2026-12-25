import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { S as save, T as savePrivacySettingsToCloud, d as isQuotaError, f as isVerifiedUser, p as load, r as appendAuditEventToCloud, s as currentUser, t as DEFAULT_PRIVACY_SETTINGS, w as saveConsentToCloud, x as sampleConsent } from "./auth-store-CxhCiUOT.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as getBatchesSnapshot } from "./batch-store-C_-EtEtj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-store-oQeJrWLU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var initialState = {
	settings: DEFAULT_PRIVACY_SETTINGS,
	consent: sampleConsent,
	events: []
};
var KEY = "edutrack.privacy";
var state = load(KEY, initialState);
var listeners = /* @__PURE__ */ new Set();
function emit() {
	save(KEY, state);
	listeners.forEach((listener) => listener());
}
function update(next, action, detail) {
	const event = {
		at: (/* @__PURE__ */ new Date()).toISOString(),
		action,
		detail
	};
	state = {
		...state,
		...next,
		events: [event, ...state.events].slice(0, 200)
	};
	emit();
	const user = currentUser();
	if (user && isVerifiedUser()) appendAuditEventToCloud(user.uid, event).catch(() => void 0);
}
function hydratePrivacy(next) {
	state = {
		settings: next.settings,
		consent: next.consent,
		events: next.events
	};
	emit();
}
function resetPrivacy() {
	state = initialState;
	emit();
}
/** Adds a line to the audit trail without changing anything else. */
function recordAudit(action, detail) {
	update({}, action, detail);
}
function setPrivacySetting(key, value) {
	const name = key === "blurFaces" ? "Face blurring" : "Per-student tracking disabled";
	const nextSettings = {
		...state.settings,
		[key]: value
	};
	update({ settings: nextSettings }, "Safeguard changed", `${name}: ${value ? "on" : "off"}`);
	const user = currentUser();
	if (user && isVerifiedUser()) savePrivacySettingsToCloud(user.uid, nextSettings).catch((error) => {
		toast.error(isQuotaError(error) ? "Database daily quota reached. Settings kept locally." : "Could not sync privacy settings to database.");
	});
}
function logConsent(batchId, className, consents, noticeSent, batchCapacity) {
	const matchedBatch = getBatchesSnapshot().find((b) => b.id === batchId);
	const found = state.consent.some((record) => record.batchId === batchId);
	const targetStudents = Math.max(0, Math.round(batchCapacity ?? matchedBatch?.capacity ?? consents));
	const consentList = (found ? state.consent : [...state.consent, {
		batchId,
		students: targetStudents,
		consents: 0,
		noticeSent: false
	}]).map((record) => record.batchId === batchId ? {
		...record,
		students: found ? Math.max(record.students, Math.round(consents)) : targetStudents,
		consents: Math.min(Math.max(0, Math.round(consents)), found ? Math.max(record.students, Math.round(consents)) : targetStudents),
		noticeSent
	} : record);
	const saved = consentList.find((record) => record.batchId === batchId);
	update({ consent: consentList }, "Consent logged", `${className}: ${saved?.consents ?? 0} of ${saved?.students ?? 0}, notice ${noticeSent ? "sent" : "not sent"}`);
	const user = currentUser();
	if (saved && user && isVerifiedUser()) saveConsentToCloud(user.uid, saved, matchedBatch).catch((error) => {
		toast.error(isQuotaError(error) ? "Database daily quota reached. Consent kept locally." : "Could not save consent record to database.");
	});
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
function usePrivacyState() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => state, () => initialState);
}
//#endregion
export { setPrivacySetting as a, resetPrivacy as i, logConsent as n, usePrivacyState as o, recordAudit as r, hydratePrivacy as t };
