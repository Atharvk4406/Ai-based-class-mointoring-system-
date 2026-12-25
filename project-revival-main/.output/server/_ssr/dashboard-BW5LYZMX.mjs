import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { t as ArrowRight } from "../_libs/lucide-react3.mjs";
import { n as Bell, t as Layers } from "../_libs/lucide-react4.mjs";
import { t as Play } from "../_libs/lucide-react14.mjs";
import { t as ScanFace } from "../_libs/lucide-react15.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, n as ProgressBar, o as attentionBand, r as SectionCard } from "./attention-BAO7-3cg.mjs";
import { A as useSessionAlerts, D as useActiveSessions, T as summariseSession, f as formatPercent, g as resolveReportForSession, k as useMonitoringSessions, l as formatDate, t as EmptyState, u as formatDuration, x as sessionDurationSeconds } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { t as StatStrip } from "./StatStrip-BFQmjxK1.mjs";
import { o as useLiveSessions } from "./session-store-B8YrvaeQ.mjs";
import { n as useToday } from "./use-today-CC0--4Kw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-BW5LYZMX.js
var import_jsx_runtime = require_jsx_runtime();
function DashboardPage() {
	const today = useToday();
	const todayIso = today ?? "";
	const batches = useBatches();
	const sessions = useMonitoringSessions();
	const activeSessions = useActiveSessions();
	const alerts = useSessionAlerts();
	const liveReports = useLiveSessions();
	const completedSessions = sessions.filter((s) => s.status === "completed");
	const todaysSessions = todayIso ? sessions.filter((s) => s.startedAt.slice(0, 10) === todayIso) : [];
	const pendingAlerts = alerts.filter((a) => a.reviewStatus === "pending");
	const className = (id) => batches.find((b) => b.id === id)?.name ?? "Class";
	const classSubject = (id) => batches.find((b) => b.id === id)?.subject ?? "General";
	const recentSummaries = completedSessions.slice(0, 4).map((sess) => {
		const report = resolveReportForSession(sess, liveReports);
		return {
			session: sess,
			report,
			summary: report ? summariseSession(report) : null
		};
	});
	const avgValues = recentSummaries.map((item) => item.summary?.average).filter((v) => typeof v === "number");
	const overallAvg = avgValues.length > 0 ? avgValues.reduce((sum, v) => sum + v, 0) / avgValues.length : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Dashboard",
			description: "Your daily classroom attention monitoring workflow",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/my-classes",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
						className: "size-4",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					}), "My Classes"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/live-monitor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanFace, {
						className: "size-4",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					}), "Live Monitor"]
				})
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatStrip, { stats: [
			{
				label: "Total classes",
				value: String(batches.length),
				detail: "Configured for monitoring"
			},
			{
				label: "Today's sessions",
				value: String(todaysSessions.length),
				detail: today ? formatDate(todayIso) : "Current day"
			},
			{
				label: "Active sessions",
				value: String(activeSessions.length),
				detail: activeSessions.length === 1 ? "1 live monitor open" : `${activeSessions.length} live monitors open`,
				tone: activeSessions.length > 0 ? "success" : "neutral"
			},
			{
				label: "Pending alerts",
				value: String(pendingAlerts.length),
				detail: overallAvg !== null ? `Recent avg engagement: ${formatPercent(overallAvg)}` : "Needs review",
				tone: pendingAlerts.length > 0 ? "warning" : "success"
			}
		] }),
		activeSessions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Currently active sessions",
			description: "Resume live monitoring or review real-time signals",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: activeSessions.map((sess) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex flex-wrap items-center gap-2 text-sm font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: className(sess.classId)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
								tone: "success",
								children: "Active"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								sess.title,
								" · ",
								sess.cameraLabel,
								" · Started",
								" ",
								new Date(sess.startedAt).toLocaleTimeString([], {
									hour: "numeric",
									minute: "2-digit"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/live-monitor",
							search: {
								class: sess.classId,
								session: sess.id
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), "Open Live Monitor"]
						})
					})]
				}, sess.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 @3xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Recent engagement summaries",
				description: "Demo baseline until Python backend connects; live browser sessions are marked Live",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/attention-analytics",
					className: "inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline",
					children: ["Analytics", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "size-3.5",
						"aria-hidden": "true"
					})]
				}),
				children: recentSummaries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No sessions completed yet",
					description: "Create a class and run a monitoring session to see engagement summaries."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y",
					children: recentSummaries.map(({ session, report, summary }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-4 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex flex-wrap items-center gap-2 text-sm font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: className(session.classId)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
										tone: session.dataOrigin === "live" ? "success" : "neutral",
										children: session.dataOrigin === "live" ? "Live" : "Demo data"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										classSubject(session.classId),
										" ·",
										" ",
										formatDate(session.startedAt.slice(0, 10)),
										" ·",
										" ",
										formatDuration(sessionDurationSeconds(session, report))
									]
								})]
							}), summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
									value: summary.average,
									label: `${className(session.classId)} engagement`,
									tone: attentionBand(summary.average).tone,
									className: "hidden w-20 sm:block"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 text-right text-sm font-semibold tabular-nums",
									children: formatPercent(summary.average)
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "No readings"
							})]
						})
					}, session.id))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Recent alerts",
				description: "Linked to specific classes and monitoring sessions",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/alerts",
					className: "inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline",
					children: ["View all", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "size-3.5",
						"aria-hidden": "true"
					})]
				}),
				children: alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No alerts recorded",
					description: "Low-engagement and eye-closure alerts appear here during sessions."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y",
					children: alerts.slice(0, 4).map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "px-4 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-start justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex flex-wrap items-center gap-1.5 text-sm font-medium",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
												className: "size-3.5 shrink-0 text-warning",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: className(alert.classId)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
												tone: alert.reviewStatus === "pending" ? "warning" : alert.reviewStatus === "reviewed" ? "success" : "neutral",
												children: alert.reviewStatus
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-xs text-muted-foreground",
										children: alert.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-[11px] text-muted-foreground",
										children: [
											alert.threshold,
											" ·",
											" ",
											new Date(alert.timestamp).toLocaleTimeString([], {
												hour: "numeric",
												minute: "2-digit"
											}),
											" ",
											"· ",
											alert.dataOrigin === "demo" ? "Demo data" : "Live"
										]
									})
								]
							})
						})
					}, alert.id))
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Recently completed sessions",
			description: "Open any completed session to review its full report or analytics",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/session-history",
				className: "inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline",
				children: ["Session History", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					className: "size-3.5",
					"aria-hidden": "true"
				})]
			}),
			className: "mt-4",
			children: completedSessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No completed sessions yet",
				description: "Completed sessions appear here automatically when you end a Live Monitor session."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: completedSessions.slice(0, 5).map((sess) => {
					const report = resolveReportForSession(sess, liveReports);
					const summary = report ? summariseSession(report) : null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-center justify-between gap-3 px-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-sm font-medium",
								children: [
									className(sess.classId),
									" — ",
									sess.title
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									classSubject(sess.classId),
									" · ",
									formatDate(sess.startedAt.slice(0, 10)),
									" ·",
									" ",
									formatDuration(sessionDurationSeconds(sess, report)),
									summary ? ` · Avg ${formatPercent(summary.average)}` : ""
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
								tone: sess.dataOrigin === "live" ? "success" : "neutral",
								children: sess.dataOrigin === "live" ? "Live" : "Demo data"
							}), report && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/session-reports",
									search: { session: report.id },
									children: "Open report"
								})
							})]
						})]
					}, sess.id);
				})
			})
		})
	] });
}
//#endregion
export { DashboardPage as component };
