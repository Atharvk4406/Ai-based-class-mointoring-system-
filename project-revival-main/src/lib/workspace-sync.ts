// Connects Firebase auth lifecycle events to the local/cloud workspace stores without circular imports.
import { initFirebaseAuth, registerWorkspaceSyncHandlers } from "./auth-store";
import { hydrateBatches, resetBatches } from "./batch-store";
import { seedStarterClassesInCloud } from "./firebase-workspace";
import { hydratePrivacy, resetPrivacy } from "./privacy-store";
import { hydrateSessions, resetSessions } from "./session-store";

let started = false;

export function startWorkspaceSync(): void {
  if (typeof window === "undefined" || started) return;
  started = true;
  registerWorkspaceSyncHandlers({
    onHydrate(data) {
      hydrateBatches(data.batches);
      hydratePrivacy({
        settings: data.settings,
        consent: data.consents,
        events: data.events,
      });
      hydrateSessions(data.sessions);
    },
    onReset() {
      resetBatches();
      resetPrivacy();
      resetSessions();
    },
  });
  initFirebaseAuth();
}

export async function loadStarterClassesForUser(uid: string): Promise<void> {
  const { batches, consents } = await seedStarterClassesInCloud(uid);
  hydrateBatches(batches);
  hydratePrivacy({
    settings: { blurFaces: true, aggregateOnly: false },
    consent: consents,
    events: [],
  });
}
