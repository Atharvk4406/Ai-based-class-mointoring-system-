import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { N as useAuth, S as save, p as load } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as centre } from "./centre-DrrD6fo8.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Trash2 } from "../_libs/lucide-react9.mjs";
import { t as Download } from "../_libs/lucide-react10.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, o as attentionBand, r as SectionCard, t as ATTENTION_RULES } from "./attention-BAO7-3cg.mjs";
import { A as useSessionAlerts, C as sessionStats, S as sessionLengthSeconds, T as summariseSession, _ as sampleSessions, b as sessionCsv, c as findDips, d as formatElapsed, f as formatPercent, h as reportPoints, i as clockTime, j as useSessionAnalyticsList, k as useMonitoringSessions, l as formatDate, o as deleteSessionCascade, t as EmptyState, u as formatDuration } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { t as StatStrip } from "./StatStrip-BFQmjxK1.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
import { o as useLiveSessions, r as deleteLiveSession } from "./session-store-B8YrvaeQ.mjs";
import { t as AttentionChart } from "./AttentionChart-BS4RP0bu.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-DpNbd-xM.mjs";
import { a as deliverFile, i as DropdownMenuTrigger, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "./download-DnhdQJ8p.mjs";
import { t as Route } from "./session-reports-DASCCO-M.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-reports-CtY_aNBF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function plain(text) {
	return text.replace(/[—–]/g, "-").replace(/·/g, "|");
}
function buildReportPdf(JsPdf, session, className, centreName, analytics) {
	const doc = new JsPdf({
		unit: "mm",
		format: "a4"
	});
	const left = 16;
	const right = 194;
	const at = (offset) => `${formatElapsed(offset)} (${clockTime(session.startMinute, offset)})`;
	doc.setFont("helvetica", "bold").setFontSize(15);
	doc.text("Session attention report", left, 20);
	doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(90);
	doc.text(plain(`${centreName} | ${className}`), left, 27);
	doc.text(plain(`${formatDate(session.date)}, started ${clockTime(session.startMinute, 0)}, ${formatDuration(sessionLengthSeconds(session))}`), left, 32);
	const summary = summariseSession(session);
	const stats = sessionStats(session);
	doc.setTextColor(20).setFontSize(11);
	if (summary) {
		doc.text(`Average attention: ${Math.round(summary.average)}%`, left, 44);
		doc.text(`Peak engagement: ${Math.round(summary.peak.percent)}% at ${at(summary.peak.offsetSeconds)}`, left, 50);
		doc.text(`Lowest dip: ${Math.round(summary.lowest.percent)}% at ${at(summary.lowest.offsetSeconds)}`, left, 56);
		doc.setFontSize(9).setTextColor(90);
		doc.text(`Readings captured: ${stats.validReadings} of ${stats.totalReadings} | On-target time: ${Math.round(stats.aboveThresholdPercent)}%`, left, 62);
		if (analytics) doc.text(`Eye closure: ${analytics.eyeClosureRatePercent}% (${analytics.drowsyEventsCount} alerts) | Avg FPS: ${analytics.avgFps} | Uncertain: ${analytics.uncertainDetectionsCount} | ${analytics.dataOrigin === "demo" ? "Demo data" : "Live on-device"}`, left, 66);
	} else doc.text("No faces were in view during this session.", left, 44);
	const bottom = 140;
	const chartLeft = 26;
	const length = Math.max(sessionLengthSeconds(session) - session.intervalSeconds, 1);
	const xOf = (offset) => chartLeft + offset / length * 168;
	const yOf = (percent) => bottom - percent / 100 * 67;
	doc.setFontSize(8).setTextColor(110).setDrawColor(215).setLineWidth(.2);
	for (const tick of [
		0,
		25,
		50,
		75,
		100
	]) {
		doc.line(chartLeft, yOf(tick), right, yOf(tick));
		doc.text(`${tick}%`, 24, yOf(tick) + 1, { align: "right" });
	}
	doc.text("0:00", chartLeft, 145);
	doc.text(formatElapsed(length), right, 145, { align: "right" });
	doc.setDrawColor(190, 60, 50).setLineDashPattern([1.5, 1.5], 0);
	const lowLine = yOf(ATTENTION_RULES.lowAttentionBelowPercent);
	doc.line(chartLeft, lowLine, right, lowLine);
	doc.setLineDashPattern([], 0);
	doc.setDrawColor(40, 40, 110).setLineWidth(.5);
	const points = reportPoints(session);
	points.forEach((point, index) => {
		const previous = points[index - 1];
		if (previous && point.offsetSeconds - previous.offsetSeconds === session.intervalSeconds) doc.line(xOf(previous.offsetSeconds), yOf(previous.percent), xOf(point.offsetSeconds), yOf(point.percent));
	});
	doc.setTextColor(20).setFont("helvetica", "bold").setFontSize(11);
	doc.text(`Dips below ${ATTENTION_RULES.lowAttentionBelowPercent}%`, left, 154);
	doc.setFont("helvetica", "normal").setFontSize(10);
	const dips = findDips(session);
	if (dips.length === 0) doc.text("None in this session.", left, 161);
	dips.slice(0, 18).forEach((dip, index) => {
		doc.text(`${at(dip.fromSeconds)} to ${at(dip.toSeconds + session.intervalSeconds)}, lowest ${Math.round(dip.lowest.percent)}%`, left, 161 + index * 6);
	});
	if (dips.length > 18) {
		doc.setFontSize(9).setTextColor(90);
		doc.text(`...and ${dips.length - 18} more dip(s). Export CSV for full readings.`, left, 269);
	}
	doc.setFontSize(8).setTextColor(110);
	doc.text("Class-level figures only. No video, faces or student names are stored. Teaching aid, not for discipline.", left, 285);
	return doc.output("blob");
}
function ExportReportButton({ session, className, analytics }) {
	const user = useAuth();
	const [pdfLibrary, setPdfLibrary] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		import("../_libs/jspdf.mjs").then((n) => n.t).then((library) => {
			if (active) setPdfLibrary(library);
		});
		return () => {
			active = false;
		};
	}, []);
	const fileName = `attention-report-${session.date}-${session.batchId}`;
	function exportCsv() {
		const blob = new Blob(["﻿", sessionCsv(session, className, analytics)], { type: "text/csv;charset=utf-8" });
		deliverFile(blob, `${fileName}.csv`);
	}
	function exportPdf() {
		if (!pdfLibrary) return;
		deliverFile(buildReportPdf(pdfLibrary.jsPDF, session, className, user?.centre || centre.name, analytics), `${fileName}.pdf`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			size: "sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
				className: "size-4",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			}), "Export report"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: exportCsv,
			children: "CSV (every reading)"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: exportPdf,
			disabled: !pdfLibrary,
			children: "PDF (one-page summary)"
		})]
	})] });
}
function SessionReportsPage() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	const user = useAuth();
	const liveSessions = useLiveSessions();
	const batches = useBatches();
	const workflowSessions = useMonitoringSessions();
	const analyticsList = useSessionAnalyticsList();
	const allAlerts = useSessionAlerts();
	const sessions = [...liveSessions, ...sampleSessions];
	const session = sessions.find((item) => item.id === search.session) ?? (() => {
		const wf = workflowSessions.find((w) => w.id === search.session);
		if (wf?.reportId) return sessions.find((s) => s.id === wf.reportId);
	})() ?? sessions[0];
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Session Reports",
		description: "No sessions yet"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-md border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No sessions yet",
			description: "A report appears here after a lecture is monitored."
		})
	})] });
	const batch = batches.find((b) => b.id === session.batchId);
	const className = (id) => batches.find((b) => b.id === id)?.name ?? "Class";
	const linkedWorkflow = workflowSessions.find((w) => w.reportId === session.id || w.id === session.id);
	const analytics = analyticsList.find((a) => a.sessionId === linkedWorkflow?.id) ?? analyticsList.find((a) => a.sessionId === session.id);
	const linkedAlerts = allAlerts.filter((a) => a.sessionId === linkedWorkflow?.id || a.sessionId === session.id);
	const at = (offset) => clockTime(session.startMinute, offset);
	const summary = summariseSession(session);
	const stats = sessionStats(session);
	const dips = findDips(session);
	const isLiveRecorded = session.source === "live";
	function handleDelete() {
		if (!session) return;
		deleteLiveSession(session.id);
		if (linkedWorkflow) deleteSessionCascade(linkedWorkflow.id);
		toast.success("Session report deleted");
		const next = sessions.find((item) => item.id !== session.id);
		navigate({
			to: ".",
			search: next ? { session: next.id } : {}
		});
	}
	const sourceBadge = session.source === "live" ? {
		tone: "success",
		label: user?.emailVerified ? "Live · Synced to database" : "Live · Saved locally"
	} : {
		tone: "neutral",
		label: "Demo data"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Session Reports",
			description: `${batch?.name ?? "Class"} · ${formatDate(session.date)} · started ${at(0)} · ${formatDuration(sessionLengthSeconds(session))}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: session.id,
					onValueChange: (id) => navigate({
						to: ".",
						search: { session: id }
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						"aria-label": "Session",
						className: "h-9 w-full bg-card sm:w-80",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectValue, { children: [
							className(session.batchId),
							" · ",
							formatDate(session.date),
							", ",
							at(0)
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: sessions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
						value: item.id,
						children: [
							className(item.batchId),
							" · ",
							formatDate(item.date),
							",",
							" ",
							clockTime(item.startMinute, 0),
							item.source === "live" ? " (Live)" : " (Demo data)"
						]
					}, item.id)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportReportButton, {
					session,
					className: className(session.batchId),
					analytics
				}),
				isLiveRecorded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						"aria-label": "Delete session report",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
							className: "size-4 text-destructive",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), "Delete"]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Delete this session report?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
					"This removes the saved class-level readings for ",
					className(session.batchId),
					" ",
					"on ",
					formatDate(session.date),
					". This cannot be undone."
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					onClick: handleDelete,
					children: "Delete report"
				})] })] })] })
			] })
		}),
		summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatStrip, { stats: [
			{
				label: "Average engagement",
				value: formatPercent(summary.average),
				detail: `${attentionBand(summary.average).label} · ${Math.round(stats.aboveThresholdPercent)}% on target`,
				tone: attentionBand(summary.average).tone
			},
			{
				label: "Peak engagement",
				value: formatPercent(summary.peak.percent),
				detail: `at ${at(summary.peak.offsetSeconds)} · ${formatElapsed(summary.peak.offsetSeconds)} in`
			},
			{
				label: "Lowest dip",
				value: formatPercent(summary.lowest.percent),
				detail: `at ${at(summary.lowest.offsetSeconds)} · ${stats.validReadings}/${stats.totalReadings} readings`
			},
			{
				label: "Avg FPS / reliability",
				value: analytics ? `${analytics.avgFps} FPS` : "—",
				detail: analytics ? `${analytics.uncertainDetectionsCount} uncertain reading(s)` : `${stats.totalReadings - stats.validReadings} no-face bucket(s)`
			}
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "rounded-md border bg-card px-4 py-3 text-sm text-muted-foreground",
			children: "No faces were in view during this session."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 @3xl:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Session details",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "divide-y text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Class"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium",
								children: batch?.name ?? "Class"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium",
								children: batch?.subject ?? "—"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Session topic"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium",
								children: linkedWorkflow?.title ?? "Monitored lecture"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Camera / source"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium",
								children: linkedWorkflow?.cameraLabel ?? "On-device camera"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Date & duration"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-medium tabular-nums",
								children: [
									formatDate(session.date),
									" · ",
									formatDuration(sessionLengthSeconds(session))
								]
							})]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Eye closure, performance & reliability",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: sourceBadge.tone,
					children: sourceBadge.label
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "divide-y text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Eye closure rate"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics ? `${analytics.eyeClosureRatePercent}%` : "Not captured"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Drowsiness events (> 1.5s closed)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics ? analytics.drowsyEventsCount : "Not captured"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Average processing FPS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics ? `${analytics.avgFps} FPS` : "Not captured"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Detection reliability"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: stats.totalReadings > 0 ? `${Math.round(stats.validReadings / stats.totalReadings * 100)}% coverage` : "—"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: "Uncertain / no-face detections"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium tabular-nums",
								children: analytics ? analytics.uncertainDetectionsCount : stats.totalReadings - stats.validReadings
							})]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Engagement timeline",
			description: className(session.batchId),
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/attention-analytics",
				search: { session: linkedWorkflow?.id ?? session.id },
				className: "text-xs font-medium text-brand hover:underline",
				children: "Open full analytics"
			}),
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttentionChart, { session }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted-foreground",
					children: "Note: Scores estimate engagement from visual cues (head pose, gaze, eye closure) and are meant as a teaching aid alongside teacher observation, not as ground truth or grading."
				})]
			})
		}),
		summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeacherValidationCard, {
			sessionId: session.id,
			systemAverage: Math.round(summary.average)
		}, session.id),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: `Important timestamps & dips below ${ATTENTION_RULES.lowAttentionBelowPercent}%`,
			description: dips.length === 0 ? "None in this session" : `${dips.length} in this session`,
			className: "mt-4",
			children: dips.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "Attention held up",
				description: `Class attention stayed at ${ATTENTION_RULES.lowAttentionBelowPercent}% or above for the whole lecture.`
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "From" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "To" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @xl:table-cell",
					children: "Duration"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @2xl:table-cell",
					children: "Into the lecture"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Lowest"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: dips.map((dip) => {
				const dipEnd = dip.toSeconds + session.intervalSeconds;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "tabular-nums",
						children: at(dip.fromSeconds)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "tabular-nums",
						children: at(dipEnd)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "hidden tabular-nums text-muted-foreground @xl:table-cell",
						children: formatDuration(dipEnd - dip.fromSeconds)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "hidden tabular-nums text-muted-foreground @2xl:table-cell",
						children: [
							formatElapsed(dip.fromSeconds),
							" – ",
							formatElapsed(dipEnd)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "text-right font-medium tabular-nums",
						children: [
							formatPercent(dip.lowest.percent),
							" at ",
							at(dip.lowest.offsetSeconds)
						]
					})
				] }, dip.fromSeconds);
			}) })] })
		}),
		linkedAlerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Linked alerts",
			description: `${linkedAlerts.length} alert(s) triggered during this session`,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/alerts",
				search: { session: linkedWorkflow?.id ?? session.id },
				className: "text-xs font-medium text-brand hover:underline",
				children: "Manage alerts"
			}),
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: linkedAlerts.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: alert.description
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							alert.threshold,
							" · ",
							formatDuration(alert.durationSeconds),
							" ·",
							" ",
							alert.dataOrigin === "demo" ? "Demo data" : "Live"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						tone: alert.reviewStatus === "pending" ? "warning" : alert.reviewStatus === "reviewed" ? "success" : "neutral",
						children: alert.reviewStatus
					})]
				}, alert.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-xs text-muted-foreground",
			children: "Reports hold class-level figures only. No raw video, faces, or student names are retained."
		})
	] });
}
var RATINGS_KEY = "edutrack.teacher-ratings";
function TeacherValidationCard({ sessionId, systemAverage }) {
	const [saved, setSaved] = (0, import_react.useState)(() => {
		const map = load(RATINGS_KEY, {});
		return typeof map[sessionId] === "number" ? map[sessionId] : null;
	});
	const [draft, setDraft] = (0, import_react.useState)(() => saved !== null ? String(saved) : String(systemAverage));
	const diff = saved !== null ? systemAverage - saved : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
		title: "Teacher validation (manual baseline)",
		description: "Compare your own observation of the class against the system estimate (saved in this browser).",
		className: "mt-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex flex-wrap items-end gap-3 px-4 py-3",
			onSubmit: (event) => {
				event.preventDefault();
				const parsed = Math.max(0, Math.min(100, Math.round(Number(draft))));
				if (!Number.isFinite(parsed)) return;
				const map = load(RATINGS_KEY, {});
				save(RATINGS_KEY, {
					...map,
					[sessionId]: parsed
				});
				setSaved(parsed);
				setDraft(String(parsed));
				toast.success("Manual baseline saved");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your observed attention (%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 0,
						max: 100,
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						className: "h-9 w-28 rounded-md border bg-background px-2.5 text-sm text-foreground tabular-nums"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					size: "sm",
					variant: "outline",
					className: "h-9",
					children: "Save baseline"
				}),
				saved !== null && diff !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"System: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-medium text-foreground",
							children: [systemAverage, "%"]
						}),
						" · Teacher:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-medium text-foreground",
							children: [saved, "%"]
						}),
						" · Delta:",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: diff > 0 ? `+${diff}%` : `${diff}%`
						})
					]
				})
			]
		})
	});
}
//#endregion
export { SessionReportsPage as component };
