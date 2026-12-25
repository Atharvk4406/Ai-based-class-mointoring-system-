import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "./react+react-dom.mjs";
import { t as require_jsx_runtime } from "./react.mjs";
import { s as Primitive } from "./@radix-ui/react-alert-dialog~session-history-B5RCFqI7~login-DXpLn8Nn~_owner-C0iF-tmr~~t7jj8ras+[...].mjs";
//#region ../node_modules/.bun/@radix-ui+react-label@2.1.21+f5ec0d97bc8d0039/node_modules/@radix-ui/react-label/dist/index.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var Label = /* @__PURE__ */ import_react.forwardRef(/* @__PURE__ */ __name(function Label2(props, forwardedRef) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primitive.label, {
		...props,
		ref: forwardedRef,
		onMouseDown: (event) => {
			if (event.target.closest("button, input, select, textarea")) return;
			props.onMouseDown?.(event);
			if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
		}
	});
}, "Label"));
//#endregion
export { Label as t };
