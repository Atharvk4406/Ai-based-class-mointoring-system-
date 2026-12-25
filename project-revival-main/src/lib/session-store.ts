// Session reports recorded by Live Monitor, synced with Firestore (class-level figures only, no video).
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import type { SessionReport } from "@/data/types";
import { currentUser, isVerifiedUser } from "./auth-store";
import { getBatchesSnapshot } from "./batch-store";
import { isQuotaError } from "./firebase";
import { deleteSessionFromCloud, saveSessionToCloud } from "./firebase-workspace";
import { load, save } from "./local-store";

const KEY = "edutrack.sessions";
let liveSessions: SessionReport[] = load<SessionReport[]>(KEY, []);
const noSessions: SessionReport[] = [];
const listeners = new Set<() => void>();

function commit(next: SessionReport[]) {
  liveSessions = next;
  save(KEY, liveSessions);
  listeners.forEach((listener) => listener());
}

export function hydrateSessions(next: SessionReport[]): void {
  commit(next);
}

export function resetSessions(): void {
  commit([]);
}

export function addLiveSession(session: SessionReport): void {
  commit([session, ...liveSessions.filter((item) => item.id !== session.id)]);

  const user = currentUser();
  if (user && isVerifiedUser()) {
    const batch = getBatchesSnapshot().find((item) => item.id === session.batchId);
    void saveSessionToCloud(user.uid, session, batch).catch((error) => {
      toast.error(
        isQuotaError(error)
          ? "Database daily quota reached. Session kept locally."
          : "Could not sync session report to database.",
      );
    });
  }
}

export function deleteLiveSession(sessionId: string): void {
  const previous = liveSessions;
  commit(liveSessions.filter((item) => item.id !== sessionId));

  const user = currentUser();
  if (user && isVerifiedUser()) {
    void deleteSessionFromCloud(user.uid, sessionId).catch((error) => {
      commit(previous);
      toast.error(
        isQuotaError(error)
          ? "Database daily quota reached. Could not delete report."
          : "Could not delete session report from database.",
      );
    });
  }
}

/** Removes every recorded session report from state and Firestore, returning how many were removed. */
export function clearLiveSessions(): number {
  const toDelete = liveSessions;
  const removed = toDelete.length;
  commit([]);

  const user = currentUser();
  if (user && isVerifiedUser()) {
    for (const item of toDelete) {
      void deleteSessionFromCloud(user.uid, item.id).catch(() => undefined);
    }
  }
  return removed;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The recorded session reports, newest first. */
export function useLiveSessions(): SessionReport[] {
  return useSyncExternalStore(
    subscribe,
    () => liveSessions,
    () => noSessions,
  );
}
