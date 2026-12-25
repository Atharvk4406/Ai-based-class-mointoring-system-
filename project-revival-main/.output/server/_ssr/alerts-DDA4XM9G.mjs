import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alerts-DDA4XM9G.js
var $$splitComponentImporter = () => import("./alerts-T-QDoEkw.mjs");
var Route = createFileRoute("/_owner/alerts")({
	validateSearch: (search) => {
		const value = search["session"];
		return typeof value === "string" ? { session: value } : {};
	},
	head: () => pageHead("Alerts", "Review classroom engagement, eye-closure, and lighting alerts linked to sessions."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
