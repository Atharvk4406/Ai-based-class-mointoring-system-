import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, n as ProgressBar, o as attentionBand, r as SectionCard } from "./attention-BAO7-3cg.mjs";
import { T as summariseSession, f as formatPercent, g as resolveReportForSession, k as useMonitoringSessions, l as formatDate, t as EmptyState, u as formatDuration, x as sessionDurationSeconds } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
import { o as useLiveSessions } from "./session-store-B8YrvaeQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-history-B5RCFqI7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SessionHistoryPage() {
	const batches = useBatches();
	const allSessions = useMonitoringSessions();
	const liveReports = useLiveSessions();
	const [classFilter, setClassFilter] = (0, import_react.useState)("all");
	const completed = allSessions.filter((s) => s.status === "completed");
	const filtered = completed.filter((s) => classFilter === "all" || s.classId === classFilter);
	const classOf = (id) => batches.find((b) => b.id === id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Session History",
		description: `${completed.length} completed ${completed.length === 1 ? "session" : "sessions"}`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value: classFilter,
			onValueChange: setClassFilter,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				"aria-label": "Filter by class",
				className: "h-9 w-56 bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All classes" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: "all",
				children: "All classes"
			}), batches.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: b.id,
				children: b.name
			}, b.id))] })]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
		title: "Completed sessions",
		description: "Demo baseline sessions are labelled Demo data until replaced by live monitoring or backend records",
		children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No completed sessions",
			description: "Complete a Live Monitor session from My Classes to see it archived here."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Class & session" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @xl:table-cell",
				children: "Subject"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @xl:table-cell",
				children: "Date"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @2xl:table-cell",
				children: "Duration"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Avg engagement" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @2xl:table-cell",
				children: "Report"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "text-right",
				children: "Action"
			})
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.map((sess) => {
			const batch = classOf(sess.classId);
			const report = resolveReportForSession(sess, liveReports);
			const summary = report ? summariseSession(report) : null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex flex-wrap items-center gap-1.5 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: batch?.name ?? "Class" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						tone: sess.dataOrigin === "live" ? "success" : "neutral",
						children: sess.dataOrigin === "live" ? "Live" : "Demo data"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: sess.title
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs text-muted-foreground @xl:table-cell",
					children: batch?.subject ?? "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs tabular-nums text-muted-foreground @xl:table-cell",
					children: formatDate(sess.startedAt.slice(0, 10))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell",
					children: formatDuration(sessionDurationSeconds(sess, report))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
						value: summary.average,
						label: `${batch?.name ?? "Class"} engagement`,
						tone: attentionBand(summary.average).tone,
						className: "hidden w-16 sm:block"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium tabular-nums",
						children: formatPercent(summary.average)
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: "No readings"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden @2xl:table-cell",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						tone: report ? "success" : "neutral",
						children: report ? "Available" : "Pending"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex items-center gap-1",
						children: report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/session-reports",
								search: { session: report.id },
								children: "Open report"
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/attention-analytics",
								search: { session: sess.id },
								children: "Analytics"
							})
						})
					})
				})
			] }, sess.id);
		}) })] })
	})] });
}
//#endregion
export { SessionHistoryPage as component };
