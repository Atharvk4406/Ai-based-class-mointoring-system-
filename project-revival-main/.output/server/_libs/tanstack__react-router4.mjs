import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "./react+react-dom.mjs";
import { f as invariant, n as dummyMatchContext, r as matchContext, w as replaceEqualDeep } from "./@tanstack/react-router~server-DsSHMNMl~router-yXUUo31f~session-history-B5RCFqI7~dashb~m3df3iza+[...].mjs";
import { t as useRouter } from "./tanstack__react-router3.mjs";
import "./@tanstack/react-router~server-DsSHMNMl~router-yXUUo31f~_owner-C0iF-tmr~session-report~cdpapwhl+[...].mjs";
//#region ../node_modules/.bun/@tanstack+react-router@1.170.42+cf05c1ac9dcb59e4/node_modules/@tanstack/react-router/dist/esm/useMatch.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useStructuralSharing(opts, router) {
	const previousResult = import_react.useRef();
	return (slice) => {
		const selected = opts?.select ? opts.select(slice) : slice;
		if (opts?.structuralSharing ?? router.options.defaultStructuralSharing) return previousResult.current = replaceEqualDeep(previousResult.current, selected);
		return selected;
	};
}
/**
* Read and select the nearest or targeted route match.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchHook
*/
function useMatch(opts) {
	const router = useRouter();
	const nearestRouteId = import_react.useContext(opts.from ? dummyMatchContext : matchContext);
	const routeId = opts.from ?? nearestRouteId;
	const matchStore = router.stores.getMatchStore(routeId);
	{
		const match = matchStore.get();
		if (!match) {
			if (opts.shouldThrow ?? true) invariant();
			return;
		}
		return opts.select ? opts.select(match) : match;
	}
}
//#endregion
export { useStructuralSharing as n, useMatch as t };
