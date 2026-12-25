import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { C as saveBatchToCloud, S as save, b as sampleBatches, c as deleteBatchFromCloud, d as isQuotaError, f as isVerifiedUser, p as load, s as currentUser } from "./auth-store-CxhCiUOT.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/batch-store-C_-EtEtj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "edutrack.batches";
var batches = load(KEY, sampleBatches);
var listeners = /* @__PURE__ */ new Set();
function commit(next) {
	batches = next;
	save(KEY, batches);
	listeners.forEach((listener) => listener());
}
function hydrateBatches(next) {
	commit(next);
}
function resetBatches() {
	commit(sampleBatches);
}
function getBatchesSnapshot() {
	return batches;
}
function upsertBatch(batch) {
	const isNew = !batches.some((item) => item.id === batch.id);
	const previous = batches;
	commit(isNew ? [...batches, batch] : batches.map((item) => item.id === batch.id ? batch : item));
	const user = currentUser();
	if (user && isVerifiedUser()) saveBatchToCloud(user.uid, batch, isNew).then((saved) => {
		commit(batches.map((item) => item.id === batch.id ? saved : item));
	}).catch((error) => {
		commit(previous);
		toast.error(isQuotaError(error) ? "Database daily quota reached. Try again tomorrow." : "Could not save class to database.");
	});
}
function deleteBatch(batchId) {
	const previous = batches;
	commit(batches.filter((item) => item.id !== batchId));
	const user = currentUser();
	if (user && isVerifiedUser()) deleteBatchFromCloud(user.uid, batchId).catch((error) => {
		commit(previous);
		toast.error(isQuotaError(error) ? "Database daily quota reached. Try again tomorrow." : "Could not delete class from database.");
	});
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
function useBatches() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => batches, () => sampleBatches);
}
//#endregion
export { upsertBatch as a, resetBatches as i, getBatchesSnapshot as n, useBatches as o, hydrateBatches as r, deleteBatch as t };
