import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attention-analytics-C4XDkW1P.js
var $$splitComponentImporter = () => import("./attention-analytics-7HCh4v8m.mjs");
var Route = createFileRoute("/_owner/attention-analytics")({
	validateSearch: (search) => {
		const value = search["session"];
		return typeof value === "string" ? { session: value } : {};
	},
	head: () => pageHead("Attention Analytics", "Inspect head pose, gaze, eye closure, detection reliability, and engagement trends per session."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
