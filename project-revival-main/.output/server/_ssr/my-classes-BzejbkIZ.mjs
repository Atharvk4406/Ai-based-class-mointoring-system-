import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { N as useAuth, a as cameraUnlocked } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn, t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Input } from "./input-iJSVqciW.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router5.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Camera, t as Plus } from "../_libs/lucide-react5.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { n as ChevronRight, t as Trash2 } from "../_libs/lucide-react9.mjs";
import { t as Play } from "../_libs/lucide-react14.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react16.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react17.mjs";
import { a as upsertBatch, o as useBatches, t as deleteBatch } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, n as ProgressBar, o as attentionBand, r as SectionCard } from "./attention-BAO7-3cg.mjs";
import { O as useClassCameraConfigs, T as summariseSession, f as formatPercent, g as resolveReportForSession, k as useMonitoringSessions, l as formatDate, m as removeClassCameraConfig, p as getClassCameraConfig, s as findActiveSessionForCamera, t as EmptyState, u as formatDuration, v as saveClassCameraConfig, w as startMonitoringSession, x as sessionDurationSeconds } from "./workflow-store-DIEu8jwP.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
import { o as useLiveSessions } from "./session-store-B8YrvaeQ.mjs";
import { n as useToday } from "./use-today-CC0--4Kw.mjs";
import { o as usePrivacyState } from "./privacy-store-oQeJrWLU.mjs";
import { t as loadStarterClassesForUser } from "./workspace-sync-DiWMhEsk.mjs";
import { t as Label } from "./label-BdthmlUV.mjs";
import { t as Route } from "./my-classes-CsArCz_k.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-Cw3of4FY.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-DpNbd-xM.mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/radix-ui__react-checkbox.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-classes-BzejbkIZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
function StartSessionDialog({ batch, open, onOpenChange }) {
	const navigate = useNavigate();
	const { consent } = usePrivacyState();
	const savedConfig = batch ? getClassCameraConfig(batch.id) : void 0;
	const [title, setTitle] = (0, import_react.useState)("");
	const [videoSource, setVideoSource] = (0, import_react.useState)(savedConfig?.sourceType ?? "webcam");
	const [cameraId, setCameraId] = (0, import_react.useState)(savedConfig?.cameraId ?? "default");
	const [cameraLabel, setCameraLabel] = (0, import_react.useState)(savedConfig?.cameraLabel ?? "Default camera");
	const [privacyAck, setPrivacyAck] = (0, import_react.useState)(true);
	const [consentAck, setConsentAck] = (0, import_react.useState)(false);
	const [conflict, setConflict] = (0, import_react.useState)(null);
	const [trackedBatchId, setTrackedBatchId] = (0, import_react.useState)(null);
	if (open && batch && trackedBatchId !== batch.id) {
		const cfg = getClassCameraConfig(batch.id);
		const unlocked = cameraUnlocked(consent.find((r) => r.batchId === batch.id));
		setTrackedBatchId(batch.id);
		setTitle(`${batch.subject} Lecture`);
		setVideoSource(cfg?.sourceType ?? "webcam");
		setCameraId(cfg?.cameraId ?? "default");
		setCameraLabel(cfg?.cameraLabel ?? "Default camera");
		setPrivacyAck(true);
		setConsentAck(unlocked);
		setConflict(null);
	}
	if (!open && trackedBatchId !== null) setTrackedBatchId(null);
	if (!batch) return null;
	const classConsentRecord = consent.find((r) => r.batchId === batch.id);
	const unlocked = cameraUnlocked(classConsentRecord);
	const activeConflict = conflict ?? findActiveSessionForCamera(cameraId, videoSource) ?? null;
	function handleSubmit(event) {
		event.preventDefault();
		if (!batch) return;
		if (!privacyAck) {
			toast.error("Confirm the privacy reminder before starting.");
			return;
		}
		saveClassCameraConfig({
			batchId: batch.id,
			sourceType: videoSource,
			cameraId: cameraId.trim() || "default",
			cameraLabel: cameraLabel.trim() || "Default camera"
		});
		const result = startMonitoringSession({
			classId: batch.id,
			title: title.trim() || `${batch.subject} Lecture`,
			videoSource,
			cameraId: cameraId.trim() || "default",
			cameraLabel: cameraLabel.trim() || "Default camera",
			consentConfirmed: consentAck || unlocked,
			privacyAcknowledged: privacyAck
		});
		if (result.conflict) {
			setConflict(result.conflict);
			toast.error("This camera is already active in another session.");
			return;
		}
		if (result.session) {
			onOpenChange(false);
			toast.success("Session started — opening Live Monitor");
			navigate({
				to: "/live-monitor",
				search: {
					class: batch.id,
					session: result.session.id
				}
			});
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Start New Session" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				batch.name,
				" · ",
				batch.subject
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "session-title",
							children: "Session topic / title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "session-title",
							required: true,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "e.g. Trigonometry — Practice Set"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "session-source",
								children: "Video source"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: videoSource,
								onValueChange: (val) => {
									setVideoSource(val);
									setConflict(null);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "session-source",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "webcam",
										children: "Live webcam"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "screen",
										children: "Online meeting tab"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "file",
										children: "Video file (CCTV)"
									})
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "session-camera-id",
								children: "Camera / source ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "session-camera-id",
								value: cameraId,
								onChange: (e) => {
									setCameraId(e.target.value);
									setConflict(null);
								},
								placeholder: "cam-room-101"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "session-camera-label",
							children: "Camera / source label"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "session-camera-label",
							value: cameraLabel,
							onChange: (e) => setCameraLabel(e.target.value),
							placeholder: "Room 101 · Front Board Camera"
						})]
					}),
					activeConflict && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						className: "rounded-md border border-l-4 border-l-warning bg-muted/40 px-3 py-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 font-medium text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
									className: "size-3.5 text-warning",
									"aria-hidden": "true"
								}), "Camera already active in another session"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-muted-foreground",
								children: [
									"“",
									activeConflict.title,
									"” is currently using camera",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium",
										children: activeConflict.cameraId
									}),
									". End that session first or pick a different source."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "outline",
								className: "mt-2 h-7 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/live-monitor",
									search: {
										class: activeConflict.classId,
										session: activeConflict.id
									},
									onClick: () => onOpenChange(false),
									children: "Open active session"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2.5 rounded-md border bg-muted/30 p-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 font-medium text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "size-4 text-success",
									"aria-hidden": "true"
								}), "Privacy & consent confirmation"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: privacyAck,
									onCheckedChange: (checked) => setPrivacyAck(Boolean(checked))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-snug text-muted-foreground",
									children: "Processing stays on-device in browser memory. No raw video or student identity is stored. Used as a teaching aid only."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: consentAck,
									onCheckedChange: (checked) => setConsentAck(Boolean(checked))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-snug text-muted-foreground",
									children: unlocked ? `Parent consent is verified for this class (${classConsentRecord?.consents}/${classConsentRecord?.students} forms).` : "Consent is still pending — session will open in preview mode until consent is logged in Privacy & Consent."
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !privacyAck || Boolean(activeConflict),
						children: "Start monitoring"
					})] })
				]
			})]
		})
	});
}
var DAY_NAMES = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
/** Day numbers a batch meets on (0 = Sunday … 6 = Saturday). Empty if the text has no day names. */
function scheduleDays(schedule) {
	const daysPart = (schedule.split("·")[0] ?? "").trim();
	const days = /* @__PURE__ */ new Set();
	for (const piece of daysPart.split(",")) {
		const [fromText, toText] = piece.split(/\s+to\s+|\s*[-–]\s*/i);
		const from = dayNumber(fromText);
		const to = dayNumber(toText);
		if (from === -1) continue;
		if (to === -1) {
			days.add(from);
			continue;
		}
		for (let day = from;; day = (day + 1) % 7) {
			days.add(day);
			if (day === to) break;
		}
	}
	return [...days].sort((a, b) => a - b);
}
function dayNumber(text) {
	if (!text) return -1;
	return DAY_NAMES.findIndex((name) => text.trim().toLowerCase().startsWith(name.toLowerCase()));
}
/** Day of the week for an ISO date: "2026-12-22" -> 2 (Tuesday). */
function weekdayOf(isoDate) {
	return (/* @__PURE__ */ new Date(`${isoDate}T00:00:00Z`)).getUTCDay();
}
/** True when the batch has a class on the given date. */
function isClassDay(schedule, isoDate) {
	return scheduleDays(schedule).includes(weekdayOf(isoDate));
}
function MyClassesPage() {
	const search = Route.useSearch();
	const today = useToday();
	const user = useAuth();
	const batches = useBatches();
	const cameraConfigs = useClassCameraConfigs();
	const allSessions = useMonitoringSessions();
	const liveReports = useLiveSessions();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(search.class ?? null);
	const [sessionDialogBatch, setSessionDialogBatch] = (0, import_react.useState)(null);
	const [seeding, setSeeding] = (0, import_react.useState)(false);
	const selectedBatch = batches.find((b) => b.id === selectedClassId) ?? batches[0] ?? null;
	const classSessions = selectedBatch ? allSessions.filter((s) => s.classId === selectedBatch.id) : [];
	const meetingToday = today ? batches.filter((batch) => isClassDay(batch.schedule, today)).length : null;
	async function handleSeedStarter() {
		if (!user?.uid || !user.emailVerified) return;
		setSeeding(true);
		try {
			await loadStarterClassesForUser(user.uid);
			toast.success("Starter classes loaded and saved to database");
		} catch {
			toast.error("Could not load starter classes.");
		} finally {
			setSeeding(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "My Classes",
			description: meetingToday === null ? `${batches.length} classes configured` : `${batches.length} classes · ${meetingToday} scheduled today`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				onClick: () => setEditing({
					id: `class-${Date.now()}`,
					name: "",
					subject: "",
					classLevel: "",
					schedule: "",
					teacher: user?.name ?? "",
					capacity: 30
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "size-4",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				}), "Create class"]
			})
		}),
		editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassForm, {
			batch: editing,
			onClose: () => setEditing(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-md border bg-card",
			children: batches.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No classes yet",
					description: "Create your first class (for example, Class 10 Mathematics) or load starter demo classes."
				}), user?.emailVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					disabled: seeding,
					onClick: () => void handleSeedStarter(),
					children: seeding ? "Loading…" : "Load starter classes"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Class" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @2xl:table-cell",
					children: "Camera / source"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @xl:table-cell",
					children: "Sessions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Actions"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: batches.map((batch) => {
				const cam = cameraConfigs.find((c) => c.batchId === batch.id);
				const sessionsForClass = allSessions.filter((s) => s.classId === batch.id);
				const activeForClass = sessionsForClass.find((s) => s.status === "active");
				const isSelected = selectedBatch?.id === batch.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					className: isSelected ? "bg-muted/40" : void 0,
					onClick: () => setSelectedClassId(batch.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-60 @xl:max-w-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex flex-wrap items-center gap-2 text-sm font-medium",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: batch.name
										}),
										activeForClass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
											tone: "success",
											children: "Active"
										}),
										today && isClassDay(batch.schedule, today) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
											tone: "info",
											className: "bg-highlight/25",
											children: "Today"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [
										batch.subject,
										" · ",
										batch.schedule
									]
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "hidden @2xl:table-cell",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
									className: "size-3.5 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: cam?.cameraLabel ?? "Default camera"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "hidden text-xs tabular-nums text-muted-foreground @xl:table-cell",
							children: [
								sessionsForClass.length,
								" ",
								sessionsForClass.length === 1 ? "session" : "sessions"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right",
							onClick: (e) => e.stopPropagation(),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex flex-wrap items-center justify-end gap-1",
								children: [
									activeForClass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "secondary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/live-monitor",
											search: {
												class: batch.id,
												session: activeForClass.id
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
												className: "size-3.5",
												"aria-hidden": "true"
											}), "Live"]
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										onClick: () => setSessionDialogBatch(batch),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
											className: "size-3.5",
											"aria-hidden": "true"
										}), "Start Session"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										onClick: () => setEditing(batch),
										children: "Edit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										"aria-label": `View sessions for ${batch.name}`,
										onClick: () => setSelectedClassId(batch.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "sm",
											"aria-label": `Delete ${batch.name}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												className: "size-3.5 text-destructive",
												"aria-hidden": "true"
											})
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, { children: [
										"Delete ",
										batch.name,
										"?"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "This removes the class and its camera configuration. Existing session reports remain available in Session History." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
										onClick: () => {
											deleteBatch(batch.id);
											removeClassCameraConfig(batch.id);
											if (selectedClassId === batch.id) setSelectedClassId(null);
											toast.success("Class removed");
										},
										children: "Delete"
									})] })] })] })
								]
							})
						})
					]
				}, batch.id);
			}) })] })
		}),
		selectedBatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: `${selectedBatch.name} — Sessions`,
			description: `${selectedBatch.subject} · Camera: ${cameraConfigs.find((c) => c.batchId === selectedBatch.id)?.cameraLabel ?? "Default camera"}`,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				onClick: () => setSessionDialogBatch(selectedBatch),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
					className: "size-3.5",
					"aria-hidden": "true"
				}), "Start New Session"]
			}),
			className: "mt-4",
			children: classSessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No sessions for this class yet",
				description: "Click Start New Session to configure your video source, confirm consent, and launch Live Monitor."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Session" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @xl:table-cell",
					children: "Duration"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "hidden @xl:table-cell",
					children: "Engagement"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Action"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: classSessions.map((sess) => {
				const report = resolveReportForSession(sess, liveReports);
				const summary = report ? summariseSession(report) : null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: sess.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							formatDate(sess.startedAt.slice(0, 10)),
							" · ",
							sess.cameraLabel
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
							tone: sess.status === "active" ? "success" : "neutral",
							children: sess.status === "active" ? "Active" : "Completed"
						}), sess.dataOrigin === "demo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
							tone: "neutral",
							children: "Demo data"
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "hidden text-xs tabular-nums text-muted-foreground @xl:table-cell",
						children: formatDuration(sessionDurationSeconds(sess, report))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "hidden @xl:table-cell",
						children: summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
								value: summary.average,
								label: `${sess.title} engagement`,
								tone: attentionBand(summary.average).tone,
								className: "w-20"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tabular-nums",
								children: formatPercent(summary.average)
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: "—"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "text-right",
						children: sess.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/live-monitor",
								search: {
									class: selectedBatch.id,
									session: sess.id
								},
								children: "Open Monitor"
							})
						}) : report ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/session-reports",
								search: { session: report.id },
								children: "View report"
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
				] }, sess.id);
			}) })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartSessionDialog, {
			batch: sessionDialogBatch,
			open: Boolean(sessionDialogBatch),
			onOpenChange: (open) => {
				if (!open) setSessionDialogBatch(null);
			}
		})
	] });
}
function ClassForm({ batch, onClose }) {
	const existingCam = getClassCameraConfig(batch.id);
	const [form, setForm] = (0, import_react.useState)(batch);
	const [sourceType, setSourceType] = (0, import_react.useState)(existingCam?.sourceType ?? "webcam");
	const [cameraId, setCameraId] = (0, import_react.useState)(existingCam?.cameraId ?? "cam-default");
	const [cameraLabel, setCameraLabel] = (0, import_react.useState)(existingCam?.cameraLabel ?? "Default camera");
	const field = (key, label, placeholder, type = "text") => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			required: true,
			type,
			min: type === "number" ? 1 : void 0,
			max: type === "number" ? 500 : void 0,
			placeholder,
			value: String(form[key]),
			onChange: (event) => setForm({
				...form,
				[key]: key === "capacity" ? Number(event.target.value) : event.target.value
			}),
			className: "h-9 rounded-md border bg-background px-2"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mb-4 grid gap-3 rounded-md border bg-card p-4 @xl:grid-cols-3",
		onSubmit: (event) => {
			event.preventDefault();
			upsertBatch(form);
			saveClassCameraConfig({
				batchId: form.id,
				sourceType,
				cameraId: cameraId.trim() || "default",
				cameraLabel: cameraLabel.trim() || "Default camera"
			});
			toast.success(batch.name ? "Class updated" : "Class created");
			onClose();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold @xl:col-span-3",
				children: batch.name ? "Edit class & camera source" : "Create new class"
			}),
			field("name", "Class name", "e.g. Class 10 Mathematics"),
			field("subject", "Subject", "e.g. Mathematics"),
			field("classLevel", "Grade / level", "e.g. Class 10"),
			field("teacher", "Teacher", "e.g. Mrs. Kavita Deshpande"),
			field("schedule", "Schedule", "e.g. Mon to Fri · 9:00–10:00 AM"),
			field("capacity", "Room capacity (seats)", "30", "number"),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Default video source" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: sourceType,
					onValueChange: (v) => setSourceType(v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						className: "h-9 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "webcam",
							children: "Live webcam"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "screen",
							children: "Online meeting tab"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "file",
							children: "Video file (CCTV)"
						})
					] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera / source ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: cameraId,
					onChange: (e) => setCameraId(e.target.value),
					placeholder: "cam-room-101",
					className: "h-9 rounded-md border bg-background px-2"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Camera / source label" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: cameraLabel,
					onChange: (e) => setCameraLabel(e.target.value),
					placeholder: "Room 101 · Front Board Camera",
					className: "h-9 rounded-md border bg-background px-2"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 @xl:col-span-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					size: "sm",
					children: "Save class"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				})]
			})
		]
	});
}
//#endregion
export { MyClassesPage as component };
