import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { t as X } from "../_libs/lucide-react18.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { t as Route } from "./alerts-DDA4XM9G.mjs";
import { i as StatusBadge, r as SectionCard } from "./attention-BAO7-3cg.mjs";
import { A as useSessionAlerts, E as updateAlertReviewStatus, k as useMonitoringSessions, l as formatDate, t as EmptyState, u as formatDuration } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { t as StatStrip } from "./StatStrip-BFQmjxK1.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alerts-T-QDoEkw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AlertsPage() {
	const search = Route.useSearch();
	const batches = useBatches();
	const sessions = useMonitoringSessions();
	const alerts = useSessionAlerts();
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [sessionFilter, setSessionFilter] = (0, import_react.useState)(search.session ?? "all");
	const className = (id) => batches.find((b) => b.id === id)?.name ?? "Class";
	const sessionTitle = (id) => sessions.find((s) => s.id === id)?.title ?? id;
	const filtered = alerts.filter((alert) => {
		if (statusFilter !== "all" && alert.reviewStatus !== statusFilter) return false;
		if (sessionFilter !== "all" && alert.sessionId !== sessionFilter) return false;
		return true;
	});
	const pendingCount = alerts.filter((a) => a.reviewStatus === "pending").length;
	const reviewedCount = alerts.filter((a) => a.reviewStatus === "reviewed").length;
	const dismissedCount = alerts.filter((a) => a.reviewStatus === "dismissed").length;
	function setStatus(alertId, status) {
		updateAlertReviewStatus(alertId, status);
		toast.success(status === "reviewed" ? "Alert marked reviewed" : "Alert dismissed");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Alerts",
			description: "Threshold alerts linked directly to the relevant class and session",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: statusFilter,
				onValueChange: (v) => setStatusFilter(v),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					"aria-label": "Filter by status",
					className: "h-9 w-40 bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "all",
						children: "All statuses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "pending",
						children: "Pending"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "reviewed",
						children: "Reviewed"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "dismissed",
						children: "Dismissed"
					})
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: sessionFilter,
				onValueChange: setSessionFilter,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					"aria-label": "Filter by session",
					className: "h-9 w-56 bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "All sessions" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: "all",
					children: "All sessions"
				}), sessions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
					value: s.id,
					children: [
						className(s.classId),
						" · ",
						s.title
					]
				}, s.id))] })]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatStrip, { stats: [
			{
				label: "Total alerts",
				value: String(alerts.length),
				detail: "Demo + live sessions"
			},
			{
				label: "Pending review",
				value: String(pendingCount),
				detail: "Awaiting teacher check",
				tone: pendingCount > 0 ? "warning" : "success"
			},
			{
				label: "Reviewed",
				value: String(reviewedCount),
				detail: "Acknowledged"
			},
			{
				label: "Dismissed",
				value: String(dismissedCount),
				detail: "Closed without action"
			}
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Alert log",
			description: "Demo alerts remain clearly labelled until the Python backend is connected",
			className: "mt-4",
			children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No matching alerts",
				description: "Adjust filters above or run a live monitoring session to capture real alerts."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Alert description" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @xl:table-cell",
					children: "Session"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @2xl:table-cell",
					children: "Threshold"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @2xl:table-cell",
					children: "Duration"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Review"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: filtered.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: alert.description
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						className(alert.classId),
						" · ",
						formatDate(alert.timestamp.slice(0, 10)),
						" ",
						new Date(alert.timestamp).toLocaleTimeString([], {
							hour: "numeric",
							minute: "2-digit"
						}),
						" ",
						"· ",
						alert.dataOrigin === "demo" ? "Demo data" : "Live"
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs @xl:table-cell",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/attention-analytics",
						search: { session: alert.sessionId },
						className: "font-medium text-brand hover:underline",
						children: sessionTitle(alert.sessionId)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell",
					children: alert.threshold
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell",
					children: formatDuration(alert.durationSeconds)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: alert.reviewStatus === "pending" ? "warning" : alert.reviewStatus === "reviewed" ? "success" : "neutral",
					children: alert.reviewStatus
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-1",
						children: [alert.reviewStatus !== "reviewed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "h-7 px-2 text-xs",
							onClick: () => setStatus(alert.id, "reviewed"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), "Review"]
						}), alert.reviewStatus !== "dismissed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							className: "h-7 px-2 text-xs text-muted-foreground",
							onClick: () => setStatus(alert.id, "dismissed"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-3.5",
								"aria-hidden": "true"
							}), "Dismiss"]
						})]
					})
				})
			] }, alert.id)) })] })
		})
	] });
}
//#endregion
export { AlertsPage as component };
