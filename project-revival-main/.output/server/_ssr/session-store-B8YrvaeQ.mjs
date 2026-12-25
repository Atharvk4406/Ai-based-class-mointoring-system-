import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { E as saveSessionToCloud, S as save, d as isQuotaError, f as isVerifiedUser, l as deleteSessionFromCloud, p as load, s as currentUser } from "./auth-store-CxhCiUOT.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as getBatchesSnapshot } from "./batch-store-C_-EtEtj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-store-B8YrvaeQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "edutrack.sessions";
var liveSessions = load(KEY, []);
var noSessions = [];
var listeners = /* @__PURE__ */ new Set();
function commit(next) {
	liveSessions = next;
	save(KEY, liveSessions);
	listeners.forEach((listener) => listener());
}
function hydrateSessions(next) {
	commit(next);
}
function resetSessions() {
	commit([]);
}
function addLiveSession(session) {
	commit([session, ...liveSessions.filter((item) => item.id !== session.id)]);
	const user = currentUser();
	if (user && isVerifiedUser()) {
		const batch = getBatchesSnapshot().find((item) => item.id === session.batchId);
		saveSessionToCloud(user.uid, session, batch).catch((error) => {
			toast.error(isQuotaError(error) ? "Database daily quota reached. Session kept locally." : "Could not sync session report to database.");
		});
	}
}
function deleteLiveSession(sessionId) {
	const previous = liveSessions;
	commit(liveSessions.filter((item) => item.id !== sessionId));
	const user = currentUser();
	if (user && isVerifiedUser()) deleteSessionFromCloud(user.uid, sessionId).catch((error) => {
		commit(previous);
		toast.error(isQuotaError(error) ? "Database daily quota reached. Could not delete report." : "Could not delete session report from database.");
	});
}
/** Removes every recorded session report from state and Firestore, returning how many were removed. */
function clearLiveSessions() {
	const toDelete = liveSessions;
	const removed = toDelete.length;
	commit([]);
	const user = currentUser();
	if (user && isVerifiedUser()) for (const item of toDelete) deleteSessionFromCloud(user.uid, item.id).catch(() => void 0);
	return removed;
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
/** The recorded session reports, newest first. */
function useLiveSessions() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => liveSessions, () => noSessions);
}
//#endregion
export { resetSessions as a, hydrateSessions as i, clearLiveSessions as n, useLiveSessions as o, deleteLiveSession as r, addLiveSession as t };
