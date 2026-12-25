import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-classes-CsArCz_k.js
var $$splitComponentImporter = () => import("./my-classes-BzejbkIZ.mjs");
var Route = createFileRoute("/_owner/my-classes")({
	validateSearch: (search) => {
		const value = search["class"];
		return typeof value === "string" ? { class: value } : {};
	},
	head: () => pageHead("My Classes", "Manage your classes, configure camera sources, review past sessions, and start a new monitoring session."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
