import { i as __toESM } from "../../_runtime.mjs";
import { n as require_react } from "../react+react-dom.mjs";
import { t as require_jsx_runtime } from "../react.mjs";
import { s as Primitive } from "./react-alert-dialog~session-history-B5RCFqI7~login-DXpLn8Nn~_owner-C0iF-tmr~~t7jj8ras+[...].mjs";
//#region ../node_modules/.bun/@radix-ui+react-visually-hidden@1.2.17+f5ec0d97bc8d0039/node_modules/@radix-ui/react-visually-hidden/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var VISUALLY_HIDDEN_STYLES = Object.freeze({
	position: "absolute",
	border: 0,
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	wordWrap: "normal"
});
var VisuallyHidden = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function VisuallyHidden2(props, forwardedRef) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.span, {
		...props,
		ref: forwardedRef,
		style: {
			...VISUALLY_HIDDEN_STYLES,
			...props.style
		}
	});
}, "VisuallyHidden"));
//#endregion
export { VisuallyHidden as n, VISUALLY_HIDDEN_STYLES as t };
