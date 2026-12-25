import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-reports-DASCCO-M.js
var $$splitComponentImporter = () => import("./session-reports-CtY_aNBF.mjs");
var Route = createFileRoute("/_owner/session-reports")({
	validateSearch: (search) => {
		const value = search["session"];
		return typeof value === "string" ? { session: value } : {};
	},
	head: () => pageHead("Session Reports", "See how class attention changed through a lecture, reliability metrics, alerts, and export CSV or PDF."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
