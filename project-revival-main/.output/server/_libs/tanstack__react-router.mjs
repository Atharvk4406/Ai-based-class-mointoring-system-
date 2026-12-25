import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "./react+react-dom.mjs";
//#region ../node_modules/.bun/@tanstack+react-router@1.170.42+cf05c1ac9dcb59e4/node_modules/@tanstack/react-router/dist/esm/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* React.use if available (React 19+), undefined otherwise.
* Use dynamic lookup to avoid Webpack compilation errors with React 18.
*/
var reactUse = import_react.use;
var useLayoutEffect = import_react.useEffect;
//#endregion
export { useLayoutEffect as n, reactUse as t };
