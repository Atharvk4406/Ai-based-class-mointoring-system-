import { n as useHydrated } from "../_libs/tanstack__react-router2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-today-CC0--4Kw.js
function useToday() {
	if (!useHydrated()) return null;
	return localIsoDate(/* @__PURE__ */ new Date());
}
function localIsoDate(date) {
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}
//#endregion
export { useToday as n, localIsoDate as t };
