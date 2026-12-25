import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn } from "./button-LOhwUeZ5.mjs";
import { g as toneDotClasses, n as ProgressBar } from "./attention-BAO7-3cg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StatStrip-BFQmjxK1.js
var import_jsx_runtime = require_jsx_runtime();
function StatStrip({ stats }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: cn("grid gap-px overflow-hidden rounded-md border bg-border", stats.length === 4 ? "grid-cols-2 @4xl:grid-cols-4" : "grid-cols-3"),
		children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 bg-card px-3 py-3 @2xl:px-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
					className: "label-caps flex items-center gap-1.5",
					children: [stat.tone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: cn("size-1.5 shrink-0 rounded-full", toneDotClasses[stat.tone])
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: stat.label
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1 text-xl font-semibold tracking-tight tabular-nums @2xl:text-2xl",
					children: stat.value
				}),
				stat.progress !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: stat.progress,
					label: stat.label,
					className: "mt-2 max-w-40"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "mt-1.5 text-xs leading-snug text-muted-foreground",
					children: stat.detail
				})
			]
		}, stat.label))
	});
}
//#endregion
export { StatStrip as t };
