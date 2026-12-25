import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as ClientOnly } from "../_libs/tanstack__react-router2.mjs";
import { t as ATTENTION_RULES } from "./attention-BAO7-3cg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AttentionChart-BS4RP0bu.js
var import_jsx_runtime = require_jsx_runtime();
var LOW = ATTENTION_RULES.lowAttentionBelowPercent;
function AttentionChart({ session }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
		className: "mb-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "h-0.5 w-4 rounded-full bg-brand"
			}), "Class attention"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "size-2 rounded-full bg-destructive"
				}),
				"Dip below ",
				LOW,
				"%"
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64" }) })] });
}
//#endregion
export { AttentionChart as t };
