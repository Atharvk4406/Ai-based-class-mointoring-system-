import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn } from "./button-LOhwUeZ5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Logo-CqM6Gvze.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className, showName = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-2.5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 32 32",
			className: "size-7 shrink-0",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "32",
				height: "32",
				rx: "6",
				className: "fill-highlight"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 21V11h9M8 16h7M8 21h9M19.5 17.5l2.5 2.5 4.5-6",
				className: "stroke-highlight-foreground",
				strokeWidth: "2.6",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				fill: "none"
			})]
		}), showName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-[15px] font-semibold tracking-tight",
			children: ["EduTrack ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium opacity-60",
				children: "AI"
			})]
		})]
	});
}
//#endregion
export { Logo as t };
