import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { t as ArrowRight } from "../_libs/lucide-react3.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, n as ProgressBar, o as attentionBand, r as SectionCard } from "./attention-BAO7-3cg.mjs";
import { A as useSessionAlerts, T as summariseSession, f as formatPercent, g as resolveReportForSession, j as useSessionAnalyticsList, k as useMonitoringSessions, l as formatDate, t as EmptyState, u as formatDuration, x as sessionDurationSeconds } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { t as StatStrip } from "./StatStrip-BFQmjxK1.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { o as useLiveSessions } from "./session-store-B8YrvaeQ.mjs";
import { t as Route } from "./attention-analytics-C4XDkW1P.mjs";
import { t as AttentionChart } from "./AttentionChart-BS4RP0bu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attention-analytics-7HCh4v8m.js
var import_jsx_runtime = require_jsx_runtime();
function AttentionAnalyticsPage() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	const batches = useBatches();
	const sessions = useMonitoringSessions();
	const analyticsList = useSessionAnalyticsList();
	const alerts = useSessionAlerts();
	const liveReports = useLiveSessions();
	const session = sessions.find((s) => s.id === search.session || s.reportId === search.session) ?? sessions[0];
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Attention Analytics",
		description: "No session data available yet"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-md border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No sessions recorded",
			description: "Start a session from My Classes to generate real on-device attention analytics."
		})
	})] });
	const className = (id) => batches.find((b) => b.id === id)?.name ?? "Class";
	const report = resolveReportForSession(session, liveReports);
	const summary = report ? summariseSession(report) : null;
	const analytics = analyticsList.find((a) => a.sessionId === session.id) ?? (report ? analyticsList.find((a) => a.sessionId === report.id) : void 0);
	const sessionAlertCount = alerts.filter((a) => a.sessionId === session.id).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Attention Analytics",
			description: `${className(session.classId)} · ${session.title} · ${formatDate(session.startedAt.slice(0, 10))}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: session.id,
				onValueChange: (id) => navigate({
					to: ".",
					search: { session: id }
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					"aria-label": "Session",
					className: "h-9 w-full bg-card sm:w-80",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectValue, { children: [
						className(session.classId),
						" · ",
						session.title
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: sessions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
					value: item.id,
					children: [
						className(item.classId),
						" · ",
						item.title,
						" (",
						item.dataOrigin === "demo" ? "Demo" : item.status === "active" ? "Live" : "Recorded",
						")"
					]
				}, item.id)) })]
			}), report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/session-reports",
					search: { session: report.id },
					children: ["Open report", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "size-3.5",
						"aria-hidden": "true"
					})]
				})
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: session.dataOrigin === "live" ? "success" : "neutral",
					children: session.dataOrigin === "live" ? "Measured on-device" : "Demo data (until Python backend connects)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Source:",
					" ",
					session.videoSource === "screen" ? "Online meeting tab" : session.videoSource === "file" ? "Video file" : "Live webcam",
					" ",
					"(",
					session.cameraLabel,
					")"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· Duration: ", formatDuration(sessionDurationSeconds(session, report))] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· Linked alerts: ", sessionAlertCount] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatStrip, { stats: [
			{
				label: "Average engagement",
				value: summary ? formatPercent(summary.average) : "—",
				detail: summary ? attentionBand(summary.average).label : "No face readings",
				...summary ? { tone: attentionBand(summary.average).tone } : {}
			},
			{
				label: "Head pose focused",
				value: analytics ? `${Math.round(analytics.headPoseFocusedPercent)}%` : "—",
				detail: analytics ? `${Math.round(analytics.headPoseTurnedPercent)}% turned away` : "No analytics yet"
			},
			{
				label: "Eye closure rate",
				value: analytics ? `${analytics.eyeClosureRatePercent}%` : "—",
				detail: analytics ? `${analytics.drowsyEventsCount} drowsy event(s)` : "No analytics yet",
				tone: analytics && analytics.drowsyEventsCount > 2 ? "warning" : "neutral"
			},
			{
				label: "Uncertain detections",
				value: analytics ? String(analytics.uncertainDetectionsCount) : "—",
				detail: analytics ? `of ${analytics.totalReadings} reading buckets` : "No analytics yet"
			}
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Engagement over time",
			description: report ? "Aggregate visual engagement estimate across the session" : "No timeline recorded yet",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
				tone: session.dataOrigin === "live" ? "success" : "neutral",
				children: session.dataOrigin === "live" ? "Live" : "Demo data"
			}),
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-4",
				children: report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttentionChart, { session: report }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Timeline unavailable",
					description: "End the active monitoring session or record readings to display the timeline graph."
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 @3xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Head pose & gaze estimates",
				description: "Visual orientation toward the board or screen",
				children: analytics ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "divide-y px-4 py-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-foreground",
									children: "Head pose focused"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "tabular-nums",
									children: [Math.round(analytics.headPoseFocusedPercent), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: analytics.headPoseFocusedPercent,
								label: "Head pose focused",
								tone: "success",
								className: "mt-1.5"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-foreground",
									children: "Head pose turned away"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "tabular-nums",
									children: [Math.round(analytics.headPoseTurnedPercent), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: analytics.headPoseTurnedPercent,
								label: "Head pose turned away",
								tone: "warning",
								className: "mt-1.5"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "font-medium text-foreground",
									children: "Gaze on board / screen"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tabular-nums",
									children: analytics.gazeOnBoardPercent === null ? "Unavailable" : `${Math.round(analytics.gazeOnBoardPercent)}%`
								})]
							}), analytics.gazeOnBoardPercent !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: analytics.gazeOnBoardPercent,
								label: "Gaze on board",
								tone: "success",
								className: "mt-1.5"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No pose/gaze summary yet",
					description: "Available once a live session completes or demo data is loaded."
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Eye closure & detection reliability",
				description: "Processing speed, coverage, and model confidence availability",
				children: analytics ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "divide-y text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Eye closure rate"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-medium tabular-nums",
								children: [analytics.eyeClosureRatePercent, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Drowsiness alerts (> 1.5s closed)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics.drowsyEventsCount
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Average processing FPS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-medium tabular-nums",
								children: [analytics.avgFps, " FPS"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Detection confidence"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics.avgConfidencePercent === null ? "Not reported (awaiting backend)" : `${Math.round(analytics.avgConfidencePercent)}%`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Valid / total readings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-medium tabular-nums",
								children: [
									analytics.validReadings,
									" / ",
									analytics.totalReadings
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Uncertain / no-face detections"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics.uncertainDetectionsCount
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No reliability metrics yet",
					description: "Available after completing a monitored session."
				})
			})]
		})
	] });
}
//#endregion
export { AttentionAnalyticsPage as component };
