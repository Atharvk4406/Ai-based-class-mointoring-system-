import { D as seedStarterClassesInCloud, _ as registerWorkspaceSyncHandlers, u as initFirebaseAuth } from "./auth-store-CxhCiUOT.mjs";
import { i as resetBatches, r as hydrateBatches } from "./batch-store-C_-EtEtj.mjs";
import { a as resetSessions, i as hydrateSessions } from "./session-store-B8YrvaeQ.mjs";
import { i as resetPrivacy, t as hydratePrivacy } from "./privacy-store-oQeJrWLU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workspace-sync-DiWMhEsk.js
var started = false;
function startWorkspaceSync() {
	if (typeof window === "undefined" || started) return;
	started = true;
	registerWorkspaceSyncHandlers({
		onHydrate(data) {
			hydrateBatches(data.batches);
			hydratePrivacy({
				settings: data.settings,
				consent: data.consents,
				events: data.events
			});
			hydrateSessions(data.sessions);
		},
		onReset() {
			resetBatches();
			resetPrivacy();
			resetSessions();
		}
	});
	initFirebaseAuth();
}
async function loadStarterClassesForUser(uid) {
	const { batches, consents } = await seedStarterClassesInCloud(uid);
	hydrateBatches(batches);
	hydratePrivacy({
		settings: {
			blurFaces: true,
			aggregateOnly: false
		},
		consent: consents,
		events: []
	});
}
//#endregion
export { startWorkspaceSync as n, loadStarterClassesForUser as t };
