// Class roster store synced with Firestore for verified signed-in owners, with local cache fallback.
import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { sampleBatches } from "@/data/batches";
import type { Batch } from "@/data/types";
import { currentUser, isVerifiedUser } from "./auth-store";
import { isQuotaError } from "./firebase";
import { deleteBatchFromCloud, saveBatchToCloud } from "./firebase-workspace";
import { load, save } from "./local-store";

const KEY = "edutrack.batches";
let batches = load<Batch[]>(KEY, sampleBatches);
const listeners = new Set<() => void>();

function commit(next: Batch[]) {
  batches = next;
  save(KEY, batches);
  listeners.forEach((listener) => listener());
}

export function hydrateBatches(next: Batch[]) {
  commit(next);
}

export function resetBatches() {
  commit(sampleBatches);
}

export function getBatchesSnapshot(): Batch[] {
  return batches;
}

export function upsertBatch(batch: Batch) {
  const isNew = !batches.some((item) => item.id === batch.id);
  const previous = batches;
  commit(
    isNew ? [...batches, batch] : batches.map((item) => (item.id === batch.id ? batch : item)),
  );

  const user = currentUser();
  if (user && isVerifiedUser()) {
    void saveBatchToCloud(user.uid, batch, isNew)
      .then((saved) => {
        commit(batches.map((item) => (item.id === batch.id ? saved : item)));
      })
      .catch((error) => {
        commit(previous);
        toast.error(
          isQuotaError(error)
            ? "Database daily quota reached. Try again tomorrow."
            : "Could not save class to database.",
        );
      });
  }
}

export function deleteBatch(batchId: string) {
  const previous = batches;
  commit(batches.filter((item) => item.id !== batchId));

  const user = currentUser();
  if (user && isVerifiedUser()) {
    void deleteBatchFromCloud(user.uid, batchId).catch((error) => {
      commit(previous);
      toast.error(
        isQuotaError(error)
          ? "Database daily quota reached. Try again tomorrow."
          : "Could not delete class from database.",
      );
    });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useBatches(): Batch[] {
  return useSyncExternalStore(
    subscribe,
    () => batches,
    () => sampleBatches,
  );
}
