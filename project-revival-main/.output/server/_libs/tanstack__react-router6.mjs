import { t as useRouter } from "./tanstack__react-router3.mjs";
import "./@tanstack/react-router~server-DsSHMNMl~router-yXUUo31f~_owner-C0iF-tmr~session-report~cdpapwhl+[...].mjs";
import "./tanstack__react-router4.mjs";
//#region ../node_modules/.bun/@tanstack+react-router@1.170.42+cf05c1ac9dcb59e4/node_modules/@tanstack/react-router/dist/esm/useRouterState.js
/**
* Subscribe to the router's state store with optional selection and
* structural sharing for render optimization.
*
* Options:
* - `select`: Project the full router state to a derived slice
* - `structuralSharing`: Replace-equal semantics for stable references
* - `router`: Read state from a specific router instance instead of context
*
* @returns The selected router state (or the full state by default).
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterStateHook
*/
function useRouterState(opts) {
	const contextRouter = useRouter({ warn: opts?.router === void 0 });
	const router = opts?.router || contextRouter;
	{
		const state = router.stores.__store.get();
		return opts?.select ? opts.select(state) : state;
	}
}
//#endregion
export { useRouterState as t };
