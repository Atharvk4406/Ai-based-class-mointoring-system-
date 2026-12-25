import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/live-monitor-ByTraG-P.js
var $$splitComponentImporter = () => import("./live-monitor-BP_G1jAe.mjs");
var Route = createFileRoute("/_owner/live-monitor")({
	validateSearch: (search) => {
		const classVal = search["class"];
		const sessionVal = search["session"];
		return {
			...typeof classVal === "string" ? { class: classVal } : {},
			...typeof sessionVal === "string" ? { session: sessionVal } : {}
		};
	},
	head: () => pageHead("Live Monitor", "Watch class attention live from a webcam, online meeting tab, or recorded video with anonymous on-device analysis."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
