import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { S as save, p as load } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as ATTENTION_RULES } from "./attention-BAO7-3cg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workflow-store-DIEu8jwP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EmptyState({ title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 py-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted-foreground",
			children: description
		})]
	});
}
var MONTH_NAMES = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
/** "2026-12-10" -> "10 Dec 2026". */
function formatDate(isoDate) {
	const [year, month, day] = isoDate.split("-");
	const monthName = MONTH_NAMES[Number(month) - 1];
	if (!year || !day || !monthName) return isoDate;
	return `${Number(day)} ${monthName} ${year}`;
}
/** 88.47 -> "88%". */
function formatPercent(value) {
	return `${Math.round(value)}%`;
}
/** The readings that have a value, each with its time from the start of the lecture. */
function reportPoints(session) {
	const points = [];
	session.attention.forEach((percent, index) => {
		if (percent !== null) points.push({
			offsetSeconds: index * session.intervalSeconds,
			percent
		});
	});
	return points;
}
/** Average, highest and lowest reading. Null when the session has no readings. */
function summariseSession(session) {
	const points = reportPoints(session);
	const first = points[0];
	if (!first) return null;
	let peak = first;
	let lowest = first;
	let total = 0;
	for (const point of points) {
		total += point.percent;
		if (point.percent > peak.percent) peak = point;
		if (point.percent < lowest.percent) lowest = point;
	}
	return {
		average: total / points.length,
		peak,
		lowest
	};
}
/** Every stretch where attention was under the low-attention line (60%). */
function findDips(session) {
	const dips = [];
	let current = null;
	session.attention.forEach((percent, index) => {
		const offsetSeconds = index * session.intervalSeconds;
		if (percent !== null && percent < ATTENTION_RULES.lowAttentionBelowPercent) {
			const point = {
				offsetSeconds,
				percent
			};
			if (!current) {
				current = {
					fromSeconds: offsetSeconds,
					toSeconds: offsetSeconds,
					lowest: point
				};
				dips.push(current);
			} else {
				current.toSeconds = offsetSeconds;
				if (percent < current.lowest.percent) current.lowest = point;
			}
		} else current = null;
	});
	return dips;
}
/** 1440 -> "24:00" (minutes:seconds from the start of the lecture). */
function formatElapsed(totalSeconds) {
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = Math.floor(totalSeconds % 60);
	return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
/** Clock time a reading was taken: lecture started 18:00, 1440 seconds in -> "6:24 PM". */
function clockTime(startMinute, offsetSeconds) {
	const minuteOfDay = (startMinute + Math.floor(offsetSeconds / 60)) % 1440;
	const hour24 = Math.floor(minuteOfDay / 60);
	const minute = minuteOfDay % 60;
	return `${hour24 % 12 === 0 ? 12 : hour24 % 12}:${String(minute).padStart(2, "0")} ${hour24 < 12 ? "AM" : "PM"}`;
}
/** Length of the lecture in seconds. */
function sessionLengthSeconds(session) {
	return session.attention.length * session.intervalSeconds;
}
/** Human-readable duration: "25 sec", "2m 15s", or "45 min". */
function formatDuration(totalSeconds) {
	const safe = Math.max(0, Math.round(totalSeconds));
	if (safe < 60) return `${safe} sec`;
	const minutes = Math.floor(safe / 60);
	const seconds = safe % 60;
	if (minutes < 10 && seconds > 0) return `${minutes}m ${seconds}s`;
	return `${minutes} min`;
}
/** Extra report coverage stats without changing summariseSession's return shape. */
function sessionStats(session) {
	const totalReadings = session.attention.length;
	const valid = session.attention.filter((value) => value !== null);
	const above = valid.filter((value) => value >= ATTENTION_RULES.lowAttentionBelowPercent).length;
	return {
		totalReadings,
		validReadings: valid.length,
		aboveThresholdPercent: valid.length === 0 ? 0 : above / valid.length * 100
	};
}
/**
* Turns one-reading-per-second into one reading per `bucketSeconds` by averaging.
* A bucket in which nobody was in view stays null.
*/
function bucketSamples(secondSamples, bucketSeconds) {
	const buckets = [];
	for (let start = 0; start < secondSamples.length; start += bucketSeconds) {
		const values = secondSamples.slice(start, start + bucketSeconds).filter((value) => value !== null);
		buckets.push(values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length);
	}
	return buckets;
}
/** The report as CSV text, one row per reading (plus optional session reliability summary). */
function sessionCsv(session, className, analytics) {
	return [
		...[
			["Class", className],
			["Date", session.date],
			...analytics ? [
				["Source", analytics.dataOrigin === "demo" ? "Demo data" : session.source],
				["Head pose focused (%)", String(Math.round(analytics.headPoseFocusedPercent))],
				["Head pose turned (%)", String(Math.round(analytics.headPoseTurnedPercent))],
				["Gaze on board (%)", analytics.gazeOnBoardPercent === null ? "unavailable" : String(Math.round(analytics.gazeOnBoardPercent))],
				["Eye closure rate (%)", String(analytics.eyeClosureRatePercent)],
				["Drowsy events", String(analytics.drowsyEventsCount)],
				["Average FPS", String(analytics.avgFps)],
				["Uncertain / no-face readings", String(analytics.uncertainDetectionsCount)]
			] : [],
			[]
		],
		[
			"Elapsed (min:sec)",
			"Clock time",
			"Class attention %"
		],
		...session.attention.map((percent, index) => {
			const offset = index * session.intervalSeconds;
			return [
				formatElapsed(offset),
				clockTime(session.startMinute, offset),
				percent === null ? "no faces in view" : String(Math.round(percent))
			];
		})
	].map((row) => row.map((cell) => `"${cell.replace(/"/g, "\"\"")}"`).join(",")).join("\r\n");
}
var sampleSessions = [
	{
		id: "s1",
		batchId: "b3",
		date: "2026-12-21",
		startMinute: 1080,
		intervalSeconds: 180,
		attention: [
			82,
			85,
			88,
			86,
			84,
			81,
			79,
			76,
			72,
			68,
			63,
			57,
			54,
			58,
			66,
			73,
			78,
			81,
			80,
			77,
			74,
			70,
			65,
			59,
			55,
			52,
			61,
			69,
			74,
			78
		],
		source: "historical"
	},
	{
		id: "s2",
		batchId: "b4",
		date: "2026-12-21",
		startMinute: 990,
		intervalSeconds: 180,
		attention: [
			78,
			81,
			83,
			84,
			86,
			85,
			82,
			80,
			77,
			75,
			73,
			71,
			68,
			66,
			64,
			62,
			65,
			70,
			74,
			77,
			79,
			80,
			78,
			75,
			72,
			69,
			67,
			66,
			70,
			73
		],
		source: "historical"
	},
	{
		id: "s3",
		batchId: "b1",
		date: "2026-12-21",
		startMinute: 420,
		intervalSeconds: 180,
		attention: [
			69,
			73,
			78,
			82,
			85,
			87,
			88,
			86,
			84,
			83,
			81,
			78,
			76,
			74,
			71,
			69,
			66,
			64,
			67,
			70
		],
		source: "historical"
	},
	{
		id: "s4",
		batchId: "b2",
		date: "2026-12-19",
		startMinute: 1020,
		intervalSeconds: 180,
		attention: [
			74,
			77,
			79,
			76,
			72,
			67,
			61,
			56,
			51,
			48,
			55,
			63,
			70,
			75,
			78,
			80,
			79,
			76,
			73,
			71,
			68,
			64,
			60,
			58,
			62,
			67,
			71,
			74,
			76,
			75
		],
		source: "historical"
	}
];
var demoCameraConfigs = [
	{
		batchId: "b1",
		sourceType: "webcam",
		cameraId: "cam-room-101",
		cameraLabel: "Room 101 · Front Board Camera",
		locationNote: "Mounted beside whiteboard"
	},
	{
		batchId: "b2",
		sourceType: "webcam",
		cameraId: "cam-room-204",
		cameraLabel: "Room 204 · Lecture Hall Camera",
		locationNote: "Ceiling bracket above projector"
	},
	{
		batchId: "b3",
		sourceType: "webcam",
		cameraId: "cam-lab-02",
		cameraLabel: "Science Lab 2 · Bench View",
		locationNote: "Side wall angle — calibrate before start"
	},
	{
		batchId: "b4",
		sourceType: "screen",
		cameraId: "tab-online-meet",
		cameraLabel: "Online Meeting Tab (Demo)",
		locationNote: "Shared browser tab for hybrid lectures"
	}
];
function isoAt(date, startMinute, addSeconds = 0) {
	const [y = 2026, m = 12, d = 21] = date.split("-").map(Number);
	return new Date(y, m - 1, d, 0, startMinute, addSeconds).toISOString();
}
var demoSessions = sampleSessions.map((rep, idx) => {
	const titles = [
		"Force & Motion — Guided Practice",
		"Partnership Accounts — Revision",
		"Quadratic Equations — Board Prep",
		"Electrostatics — Problem Solving"
	];
	const cam = demoCameraConfigs.find((c) => c.batchId === rep.batchId);
	const durationSeconds = rep.attention.length * rep.intervalSeconds;
	return {
		id: rep.id,
		classId: rep.batchId,
		title: titles[idx] ?? `Lecture Session ${idx + 1}`,
		videoSource: cam?.sourceType ?? "webcam",
		cameraId: cam?.cameraId ?? "default",
		cameraLabel: cam?.cameraLabel ?? "Default camera",
		consentConfirmed: true,
		privacyAcknowledged: true,
		status: "completed",
		startedAt: isoAt(rep.date, rep.startMinute),
		endedAt: isoAt(rep.date, rep.startMinute, durationSeconds),
		dataOrigin: "demo",
		reportId: rep.id
	};
});
var demoAnalytics = sampleSessions.map((rep) => {
	const valid = rep.attention.filter((v) => v !== null);
	const avg = valid.length === 0 ? 0 : valid.reduce((a, b) => a + b, 0) / valid.length;
	const focused = Math.round(Math.min(100, Math.max(0, avg + 4)));
	const gazeOn = Math.round(Math.min(100, Math.max(0, avg - 2)));
	return {
		sessionId: rep.id,
		headPoseFocusedPercent: focused,
		headPoseTurnedPercent: Math.max(0, 100 - focused),
		gazeOnBoardPercent: gazeOn,
		gazeAwayPercent: Math.max(0, 100 - gazeOn),
		eyeClosureRatePercent: avg < 72 ? 6.4 : 3.2,
		drowsyEventsCount: avg < 72 ? 4 : 1,
		avgFps: 14,
		avgConfidencePercent: null,
		uncertainDetectionsCount: rep.attention.filter((v) => v === null).length,
		totalReadings: rep.attention.length,
		validReadings: valid.length,
		dataOrigin: "demo"
	};
});
var demoAlerts = [
	{
		id: "al-demo-1",
		sessionId: "s1",
		classId: "b3",
		type: "sustained-low-engagement",
		description: "Aggregate visual engagement stayed below 60% during numericals segment.",
		timestamp: isoAt("2026-12-21", 1080, 1980),
		elapsedSeconds: 1980,
		threshold: "< 60% for 20s",
		durationSeconds: 360,
		reviewStatus: "pending",
		dataOrigin: "demo"
	},
	{
		id: "al-demo-2",
		sessionId: "s1",
		classId: "b3",
		type: "sustained-low-engagement",
		description: "Second engagement dip observed near end of lecture.",
		timestamp: isoAt("2026-12-21", 1080, 4140),
		elapsedSeconds: 4140,
		threshold: "< 60% for 20s",
		durationSeconds: 540,
		reviewStatus: "reviewed",
		dataOrigin: "demo"
	},
	{
		id: "al-demo-3",
		sessionId: "s4",
		classId: "b2",
		type: "eye-closure",
		description: "Elevated drowsiness/eye-closure cues detected across multiple frames.",
		timestamp: isoAt("2026-12-19", 1020, 1440),
		elapsedSeconds: 1440,
		threshold: "Eyes closed > 1.5s",
		durationSeconds: 180,
		reviewStatus: "pending",
		dataOrigin: "demo"
	},
	{
		id: "al-demo-4",
		sessionId: "s4",
		classId: "b2",
		type: "sustained-low-engagement",
		description: "Class attention estimate dropped below threshold during derivation.",
		timestamp: isoAt("2026-12-19", 1020, 1260),
		elapsedSeconds: 1260,
		threshold: "< 60% for 20s",
		durationSeconds: 540,
		reviewStatus: "dismissed",
		dataOrigin: "demo"
	}
];
var CAMERA_KEY = "edutrack.workflow.cameras";
var SESSIONS_KEY = "edutrack.workflow.sessions";
var ANALYTICS_KEY = "edutrack.workflow.analytics";
var ALERTS_KEY = "edutrack.workflow.alerts";
var EMPTY_STATE = {
	cameras: demoCameraConfigs,
	sessions: demoSessions,
	analytics: demoAnalytics,
	alerts: demoAlerts
};
var state = {
	cameras: load(CAMERA_KEY, demoCameraConfigs),
	sessions: load(SESSIONS_KEY, demoSessions),
	analytics: load(ANALYTICS_KEY, demoAnalytics),
	alerts: load(ALERTS_KEY, demoAlerts)
};
var listeners = /* @__PURE__ */ new Set();
function notify() {
	listeners.forEach((l) => l());
}
function saveCameras(next) {
	state = {
		...state,
		cameras: next
	};
	save(CAMERA_KEY, next);
	notify();
}
function saveSessions(next) {
	state = {
		...state,
		sessions: next
	};
	save(SESSIONS_KEY, next);
	notify();
}
function saveAnalytics(next) {
	state = {
		...state,
		analytics: next
	};
	save(ANALYTICS_KEY, next);
	notify();
}
function saveAlerts(next) {
	state = {
		...state,
		alerts: next
	};
	save(ALERTS_KEY, next);
	notify();
}
function getClassCameraConfig(batchId) {
	return state.cameras.find((c) => c.batchId === batchId);
}
function saveClassCameraConfig(config) {
	saveCameras(state.cameras.some((c) => c.batchId === config.batchId) ? state.cameras.map((c) => c.batchId === config.batchId ? config : c) : [...state.cameras, config]);
}
function removeClassCameraConfig(batchId) {
	saveCameras(state.cameras.filter((c) => c.batchId !== batchId));
}
function findActiveSessionForCamera(cameraId, videoSource, excludeSessionId) {
	if (videoSource !== "webcam" || !cameraId) return void 0;
	return state.sessions.find((s) => s.status === "active" && s.videoSource === "webcam" && s.cameraId === cameraId && s.id !== excludeSessionId);
}
function startMonitoringSession(input) {
	const conflict = findActiveSessionForCamera(input.cameraId, input.videoSource);
	if (conflict) return { conflict };
	const session = {
		id: `sess-${Date.now()}`,
		classId: input.classId,
		title: input.title.trim() || "Classroom session",
		videoSource: input.videoSource,
		cameraId: input.cameraId || "default",
		cameraLabel: input.cameraLabel || "Default camera",
		consentConfirmed: input.consentConfirmed,
		privacyAcknowledged: input.privacyAcknowledged,
		status: "active",
		startedAt: (/* @__PURE__ */ new Date()).toISOString(),
		dataOrigin: "live"
	};
	saveSessions([session, ...state.sessions]);
	return { session };
}
function completeMonitoringSession(sessionId, options) {
	const target = state.sessions.find((s) => s.id === sessionId);
	if (!target) return void 0;
	const updated = {
		...target,
		status: "completed",
		endedAt: (/* @__PURE__ */ new Date()).toISOString(),
		...options?.reportId ? { reportId: options.reportId } : {}
	};
	saveSessions(state.sessions.map((s) => s.id === sessionId ? updated : s));
	if (options?.analytics) saveSessionAnalytics(options.analytics);
	return updated;
}
function saveSessionAnalytics(record) {
	saveAnalytics(state.analytics.some((a) => a.sessionId === record.sessionId) ? state.analytics.map((a) => a.sessionId === record.sessionId ? record : a) : [record, ...state.analytics]);
}
function addSessionAlert(alert) {
	const created = {
		...alert,
		id: `al-${Date.now()}-${Math.floor(Math.random() * 1e3)}`
	};
	saveAlerts([created, ...state.alerts]);
	return created;
}
function updateAlertReviewStatus(alertId, reviewStatus) {
	saveAlerts(state.alerts.map((a) => a.id === alertId ? {
		...a,
		reviewStatus
	} : a));
}
function deleteSessionCascade(sessionId) {
	saveSessions(state.sessions.filter((s) => s.id !== sessionId));
	saveAnalytics(state.analytics.filter((a) => a.sessionId !== sessionId));
	saveAlerts(state.alerts.filter((a) => a.sessionId !== sessionId));
}
function resolveReportForSession(session, liveReports) {
	const allReports = [...liveReports, ...sampleSessions];
	if (!session) return void 0;
	if (session.reportId) {
		const match = allReports.find((r) => r.id === session.reportId);
		if (match) return match;
	}
	return allReports.find((r) => r.id === session.id);
}
function sessionDurationSeconds(session, report) {
	if (session.endedAt) {
		const diff = Math.round((new Date(session.endedAt).getTime() - new Date(session.startedAt).getTime()) / 1e3);
		if (diff > 0) return diff;
	}
	if (report) return report.attention.length * report.intervalSeconds;
	if (session.status === "active") return Math.max(0, Math.round((Date.now() - new Date(session.startedAt).getTime()) / 1e3));
	return 0;
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
function useClassCameraConfigs() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => state.cameras, () => EMPTY_STATE.cameras);
}
function useMonitoringSessions() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => state.sessions, () => EMPTY_STATE.sessions);
}
function useActiveSessions() {
	return useMonitoringSessions().filter((s) => s.status === "active");
}
function useSessionAnalyticsList() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => state.analytics, () => EMPTY_STATE.analytics);
}
function useSessionAlerts() {
	return (0, import_react.useSyncExternalStore)(subscribe, () => state.alerts, () => EMPTY_STATE.alerts);
}
//#endregion
export { useSessionAlerts as A, sessionStats as C, useActiveSessions as D, updateAlertReviewStatus as E, useClassCameraConfigs as O, sessionLengthSeconds as S, summariseSession as T, sampleSessions as _, completeMonitoringSession as a, sessionCsv as b, findDips as c, formatElapsed as d, formatPercent as f, resolveReportForSession as g, reportPoints as h, clockTime as i, useSessionAnalyticsList as j, useMonitoringSessions as k, formatDate as l, removeClassCameraConfig as m, addSessionAlert as n, deleteSessionCascade as o, getClassCameraConfig as p, bucketSamples as r, findActiveSessionForCamera as s, EmptyState as t, formatDuration as u, saveClassCameraConfig as v, startMonitoringSession as w, sessionDurationSeconds as x, saveSessionAnalytics as y };
