import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn } from "./button-LOhwUeZ5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attention-BAO7-3cg.js
var import_jsx_runtime = require_jsx_runtime();
function SectionCard({ title, description, action, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("overflow-hidden rounded-md border bg-card", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-11 items-center justify-between gap-3 border-b px-4 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-baseline gap-x-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: title
				}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: description
				})]
			}), action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0",
				children: action
			})]
		}), children]
	});
}
/** Background colour for each tone. Shared by dots and bars across the app. */
var toneDotClasses = {
	success: "bg-success",
	warning: "bg-warning",
	danger: "bg-destructive",
	info: "bg-info",
	neutral: "bg-muted-foreground/50"
};
function StatusBadge({ tone, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-secondary px-1.5 py-0.5 text-xs font-medium text-foreground", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: cn("size-1.5 shrink-0 rounded-full", toneDotClasses[tone])
		}), children]
	});
}
function ProgressBar({ value, label, tone = "neutral", className }) {
	const safeValue = Math.min(Math.max(value, 0), 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "progressbar",
		"aria-label": label,
		"aria-valuenow": Math.round(safeValue),
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		className: cn("h-1.5 w-full overflow-hidden rounded-full bg-secondary", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("h-full rounded-full", tone === "neutral" ? "bg-foreground/70" : toneDotClasses[tone]),
			style: { width: `${safeValue}%` }
		})
	});
}
var ATTENTION_RULES = {
	maxYawDegrees: 25,
	maxPitchDegrees: 20,
	maxGazeOffset: .6,
	eyeClosedAbove: .55,
	drowsyAfterSeconds: 1.5,
	lowAttentionBelowPercent: 60,
	lowAttentionAfterSeconds: 20,
	studentLowAlertAfterSeconds: 15,
	engagedFromPercent: 75
};
/** Head pose: true when the head faces the board (the camera sits beside the board). */
function headFocused(signals) {
	return Math.abs(signals.yawDegrees) <= ATTENTION_RULES.maxYawDegrees && Math.abs(signals.pitchDegrees) <= ATTENTION_RULES.maxPitchDegrees;
}
/** Eye gaze: true when the eyes look towards the board. */
function gazeOnBoard(signals) {
	return signals.gazeOffset <= ATTENTION_RULES.maxGazeOffset;
}
function eyesClosed(signals) {
	return signals.eyeClosure > ATTENTION_RULES.eyeClosedAbove;
}
/** Status of one student. `eyesClosedSeconds` is how long the eyes have been shut without a break. */
function statusFor(signals, eyesClosedSeconds) {
	if (eyesClosed(signals) && eyesClosedSeconds >= ATTENTION_RULES.drowsyAfterSeconds) return "drowsy";
	if (!headFocused(signals) || !gazeOnBoard(signals)) return "distracted";
	return "attentive";
}
/** Share of students in view who are attentive, 0–100. Null when nobody is in view. */
function classAttentionPercent(statuses) {
	if (statuses.length === 0) return null;
	return statuses.filter((status) => status === "attentive").length / statuses.length * 100;
}
/**
* How many seconds class attention has stayed low, counting back from now.
* `secondSamples` holds one class-attention reading per second (null = nobody in view).
*/
function lowAttentionRunSeconds(secondSamples) {
	let seconds = 0;
	for (let index = secondSamples.length - 1; index >= 0; index--) {
		const sample = secondSamples[index];
		if (sample == null || sample >= ATTENTION_RULES.lowAttentionBelowPercent) break;
		seconds++;
	}
	return seconds;
}
/** True when the teaching-aid prompt should show. */
function isSustainedLowAttention(secondSamples) {
	return lowAttentionRunSeconds(secondSamples) >= ATTENTION_RULES.lowAttentionAfterSeconds;
}
/** Label and colour for a class-attention figure. */
function attentionBand(percent) {
	if (percent >= ATTENTION_RULES.engagedFromPercent) return {
		label: "Engaged",
		tone: "success"
	};
	if (percent >= ATTENTION_RULES.lowAttentionBelowPercent) return {
		label: "Mixed",
		tone: "warning"
	};
	return {
		label: "Low attention",
		tone: "danger"
	};
}
var statusLabels = {
	attentive: "Attentive",
	distracted: "Distracted",
	drowsy: "Drowsy"
};
var statusTones = {
	attentive: "success",
	distracted: "danger",
	drowsy: "warning"
};
/** 3 -> "Student #03". Students are numbered in the order they come into view; no names are used. */
function anonymousLabel(id) {
	return `Student #${String(id).padStart(2, "0")}`;
}
//#endregion
export { anonymousLabel as a, eyesClosed as c, isSustainedLowAttention as d, lowAttentionRunSeconds as f, toneDotClasses as g, statusTones as h, StatusBadge as i, gazeOnBoard as l, statusLabels as m, ProgressBar as n, attentionBand as o, statusFor as p, SectionCard as r, classAttentionPercent as s, ATTENTION_RULES as t, headFocused as u };
