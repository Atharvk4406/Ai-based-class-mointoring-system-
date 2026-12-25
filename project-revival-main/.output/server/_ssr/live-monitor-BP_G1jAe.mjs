import { i as __toESM } from "../_runtime.mjs";
import { n as performance_default, t as init_performance } from "../_libs/unenv.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { N as useAuth, a as cameraUnlocked } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn, t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Monitor, c as Film, d as Crosshair, i as RotateCcw, l as Eye, n as VideoOff, o as Lightbulb, r as SunDim, s as FlipHorizontal2, t as Video, u as ExternalLink } from "../_libs/lucide-react12.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react13.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react16.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react17.mjs";
import { t as X } from "../_libs/lucide-react18.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { a as anonymousLabel, c as eyesClosed, d as isSustainedLowAttention, f as lowAttentionRunSeconds, h as statusTones, i as StatusBadge, l as gazeOnBoard, m as statusLabels, n as ProgressBar, o as attentionBand, p as statusFor, r as SectionCard, s as classAttentionPercent, t as ATTENTION_RULES, u as headFocused } from "./attention-BAO7-3cg.mjs";
import { A as useSessionAlerts, a as completeMonitoringSession, d as formatElapsed, f as formatPercent, k as useMonitoringSessions, n as addSessionAlert, r as bucketSamples, t as EmptyState, w as startMonitoringSession, y as saveSessionAnalytics } from "./workflow-store-DIEu8jwP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-BN4gXQ1u.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
import { t as addLiveSession } from "./session-store-B8YrvaeQ.mjs";
import { t as localIsoDate } from "./use-today-CC0--4Kw.mjs";
import { a as setPrivacySetting, o as usePrivacyState } from "./privacy-store-oQeJrWLU.mjs";
import { t as loadStarterClassesForUser } from "./workspace-sync-DiWMhEsk.mjs";
import { t as Route } from "./live-monitor-ByTraG-P.mjs";
import { t as Label } from "./label-BdthmlUV.mjs";
import { t as Switch } from "./switch-l7kTXrR1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/live-monitor-BP_G1jAe.js
init_performance();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var arcColours = {
	success: "stroke-success",
	warning: "stroke-warning",
	danger: "stroke-destructive"
};
var ARC_LENGTH = Math.PI * 80;
function AttentionGauge({ percent, studentsInView, live }) {
	const band = percent === null ? null : attentionBand(percent);
	const filled = percent === null ? 0 : Math.min(Math.max(percent, 0), 100) / 100 * ARC_LENGTH;
	const arcColour = band && band.tone !== "info" && band.tone !== "neutral" ? arcColours[band.tone] : "stroke-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-md border bg-card px-4 pb-4 pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "Class attention"
				}), band ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: band.tone,
					children: band.label
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: "neutral",
					children: live ? "No faces in view" : "Camera off"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto mt-2 w-full max-w-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 200 108",
					className: "w-full",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 20 100 A 80 80 0 0 1 180 100",
						fill: "none",
						strokeWidth: "14",
						strokeLinecap: "round",
						className: "stroke-secondary"
					}), percent !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M 20 100 A 80 80 0 0 1 180 100",
						fill: "none",
						strokeWidth: "14",
						strokeLinecap: "round",
						strokeDasharray: `${filled} ${ARC_LENGTH}`,
						className: cn("transition-[stroke-dasharray] duration-300", arcColour)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-testid": "class-attention",
						className: "text-4xl font-semibold leading-none tracking-tight tabular-nums",
						children: percent === null ? "—" : `${Math.round(percent)}%`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Class attentive"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-center text-xs text-muted-foreground",
				children: live ? `${studentsInView} ${studentsInView === 1 ? "student" : "students"} in view` : "Start the live camera to see the class figure."
			})
		]
	});
}
function Split({ title, goodLabel, good, otherLabel, other, live }) {
	const total = good + other;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-card px-4 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "label-caps",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-1.5 flex items-baseline justify-between gap-3 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-lg font-semibold tabular-nums text-foreground",
						children: live ? good : "—"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: goodLabel })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: otherLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-lg font-semibold tabular-nums text-foreground",
						children: live ? other : "—"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex h-1.5 overflow-hidden rounded-full bg-secondary",
				"aria-hidden": "true",
				children: total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "bg-success",
					style: { width: `${good / total * 100}%` }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "bg-destructive",
					style: { width: `${other / total * 100}%` }
				})] })
			})
		]
	});
}
function EngagementBreakdown({ snapshot }) {
	const live = snapshot.phase === "live";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Engagement breakdown",
		className: "grid gap-px overflow-hidden rounded-md border bg-border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Split, {
				title: "Eye gaze",
				goodLabel: "looking at board",
				good: snapshot.gazeOnBoard,
				otherLabel: "away",
				other: snapshot.gazeAway,
				live
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Split, {
				title: "Head pose",
				goodLabel: "focused",
				good: snapshot.headFocused,
				otherLabel: "turned",
				other: snapshot.headTurned,
				live
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 bg-card px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "label-caps",
					children: "Drowsiness / eye closure"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: "Eyes closed for more than 1.5 seconds"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "shrink-0 text-right text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("block text-lg font-semibold tabular-nums", live && snapshot.drowsy > 0 ? "text-warning" : "text-foreground"),
						children: live ? snapshot.drowsy : "—"
					}), snapshot.drowsy === 1 ? "alert" : "alerts"]
				})]
			})
		]
	});
}
var legend = [
	{
		label: "Attentive",
		colour: "bg-success"
	},
	{
		label: "Distracted",
		colour: "bg-destructive"
	},
	{
		label: "Drowsy",
		colour: "bg-warning"
	}
];
function LiveFeed({ videoRef, canvasRef, snapshot, blurFaces, blurLocked, onBlurChange, onRetryModel, className }) {
	const live = snapshot.phase === "live";
	const sourceLabel = snapshot.source === "screen" ? "Meeting tab" : snapshot.source === "file" ? "Video file" : "Webcam";
	const statusNote = live ? snapshot.previewOnly ? `${sourceLabel} preview · ${formatElapsed(snapshot.elapsedSeconds)} (not recorded)` : snapshot.modelStatus === "loading" ? `${sourceLabel} · ${formatElapsed(snapshot.elapsedSeconds)} · Loading face model…` : snapshot.modelStatus === "error" ? `${sourceLabel} · ${formatElapsed(snapshot.elapsedSeconds)} · Face model unavailable` : `${sourceLabel} · Running ${formatElapsed(snapshot.elapsedSeconds)}` : void 0;
	const openHref = typeof window !== "undefined" ? window.location.href : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
		title: "Live classroom feed",
		...statusNote ? { description: statusNote } : {},
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "blur-faces",
				className: "text-xs font-normal text-muted-foreground",
				children: "Blur faces"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
				id: "blur-faces",
				checked: blurFaces,
				disabled: blurLocked,
				onCheckedChange: onBlurChange
			})]
		}),
		...className ? { className } : {},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video bg-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					ref: videoRef,
					autoPlay: true,
					muted: true,
					playsInline: true,
					"aria-hidden": "true",
					className: "absolute inset-0 size-full object-contain opacity-0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					role: "img",
					"aria-label": "Live video picture with a box around each detected face",
					className: cn("absolute inset-0 size-full object-contain", !live && "hidden")
				}),
				live && snapshot.modelStatus === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 rounded bg-foreground/75 px-2.5 py-1 text-xs text-background",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "size-3.5 animate-spin",
						"aria-hidden": "true"
					}), "Feed connected · loading face model…"]
				}),
				live && snapshot.modelStatus === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-2 top-2 flex flex-wrap items-center justify-between gap-2 rounded bg-foreground/85 px-3 py-1.5 text-xs text-background",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Feed connected · face detection failed to load" }), onRetryModel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "secondary",
						size: "sm",
						className: "h-6 px-2 text-xs",
						onClick: onRetryModel,
						children: "Retry model"
					})]
				}),
				live && snapshot.modelStatus === "ready" && (snapshot.lighting === "dim" || snapshot.lighting === "backlit") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1.5 rounded bg-foreground/75 px-2.5 py-1 text-xs text-background",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SunDim, {
						className: "size-3.5 text-warning",
						"aria-hidden": "true"
					}), snapshot.lighting === "dim" ? "Low room light" : "Strong backlighting"]
				}),
				live && blurLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pointer-events-none absolute bottom-2 left-2 rounded bg-foreground/70 px-2 py-0.5 text-[11px] text-background/90",
					children: "Full-frame blur is on (Anonymized Mode) — toggle it off above to view the clear feed."
				}),
				!live && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-background",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, {
							className: "size-6 opacity-70",
							strokeWidth: 1.5,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: snapshot.phase === "starting" ? `Connecting ${sourceLabel.toLowerCase()}…` : snapshot.phase === "error" ? `${sourceLabel} could not connect` : "No video feed active"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-xs opacity-75",
							children: snapshot.phase === "starting" ? "Approve the browser permission prompt if shown." : snapshot.phase === "error" && snapshot.error ? snapshot.error : "Use your Webcam, share an online Meeting tab, or choose a recorded CCTV/lecture Video file."
						}),
						snapshot.phase === "error" && snapshot.isPermissionError && openHref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "secondary",
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: openHref,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
									className: "size-3.5",
									"aria-hidden": "true"
								}), "Open in new tab"]
							})
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-2 text-xs text-muted-foreground",
			children: [legend.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: cn("size-2 rounded-[2px]", item.colour)
				}), item.label]
			}, item.label)), live && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "ml-auto tabular-nums",
				children: [
					"Lighting:",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium capitalize text-foreground",
						children: snapshot.lighting === "unknown" ? "Checking…" : snapshot.lighting
					})
				]
			})]
		})]
	});
}
function StudentTimeline({ snapshot, aggregateOnly }) {
	const live = snapshot.phase === "live";
	if (aggregateOnly) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
		title: "Anonymized student timeline",
		description: "Class-only mode",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "Per-student tracking is off",
			description: "Only class-level figures are shown. Turn student numbers back on in Privacy & Consent."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
		title: "Anonymized student timeline",
		description: `Numbers follow positions only (no facial recognition). Check-in flag appears after ${ATTENTION_RULES.studentLowAlertAfterSeconds}s of continuous distraction or drowsiness.`,
		children: snapshot.students.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: live ? "No faces in view" : "Nothing to show yet",
			description: live ? "Check that the camera or video frames show faces clearly and the room is lit." : "Students appear here once a live webcam, meeting tab, or video file is running."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Student" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Live status" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @xl:table-cell",
				children: "Head angle (Yaw / Pitch)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "text-right",
				children: "Session attention"
			})
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: snapshot.students.map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-medium tabular-nums",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: student.label }), student.persistentLow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StatusBadge, {
						tone: "warning",
						className: "gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
								className: "size-3 text-warning",
								"aria-hidden": "true"
							}),
							"Check-in (",
							student.lowSeconds,
							"s)"
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
				tone: statusTones[student.status],
				children: statusLabels[student.status]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				className: "hidden text-xs tabular-nums text-muted-foreground @xl:table-cell",
				children: [
					student.yaw,
					"° / ",
					student.pitch,
					"°"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
					value: student.sessionPercent,
					label: `${student.label} session attention`,
					className: "hidden w-24 @xl:block"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-10 text-right tabular-nums",
					children: formatPercent(student.sessionPercent)
				})]
			}) })
		] }, student.id)) })] })
	});
}
function TeachingAidPrompt({ lowSeconds, onDismiss }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-md border border-l-4 border-l-highlight bg-card px-3 py-2.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
				className: "mt-0.5 size-4 text-warning",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: "Teaching aid prompt"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-xs leading-relaxed text-muted-foreground",
					children: [
						"Class attention has been under ",
						ATTENTION_RULES.lowAttentionBelowPercent,
						"% for",
						" ",
						lowSeconds,
						" seconds. A good moment for a quick question, an example or a short break."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "size-7 shrink-0",
				"aria-label": "Dismiss teaching aid prompt",
				onClick: onDismiss,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
					className: "size-4",
					"aria-hidden": "true"
				})
			})
		]
	});
}
var WASM_URLS = ["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm", "https://unpkg.com/@mediapipe/tasks-vision@1.5.0/wasm"];
var MODEL_URLS = ["/models/face_landmarker.task", "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"];
var MAX_FACES = 20;
var probeCanvas = null;
/** Samples frame brightness to detect dim rooms or strong backlighting. */
function measureLighting(video) {
	if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < 2) return "unknown";
	try {
		probeCanvas ??= document.createElement("canvas");
		const w = 32;
		const h = 18;
		probeCanvas.width = w;
		probeCanvas.height = h;
		const ctx = probeCanvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return "unknown";
		ctx.drawImage(video, 0, 0, w, h);
		const { data } = ctx.getImageData(0, 0, w, h);
		let sum = 0;
		let brightPixels = 0;
		let darkPixels = 0;
		const count = 576;
		for (let i = 0; i < data.length; i += 4) {
			const r = data[i] ?? 0;
			const g = data[i + 1] ?? 0;
			const b = data[i + 2] ?? 0;
			const luma = .2126 * r + .7152 * g + .0722 * b;
			sum += luma;
			if (luma > 235) brightPixels++;
			if (luma < 45) darkPixels++;
		}
		if (sum / count < 52) return "dim";
		if (brightPixels / count > .28 && darkPixels / count > .16) return "backlit";
		return "good";
	} catch {
		return "unknown";
	}
}
async function loadFaceDetector() {
	const { FaceLandmarker, FilesetResolver } = await import("../_libs/mediapipe__tasks-vision.mjs").then((n) => n.t);
	let files = null;
	let lastError;
	for (const wasmUrl of WASM_URLS) try {
		files = await FilesetResolver.forVisionTasks(wasmUrl);
		break;
	} catch (error) {
		lastError = error;
	}
	if (!files) throw lastError ?? /* @__PURE__ */ new Error("Could not load MediaPipe WASM runtime.");
	let landmarker = null;
	for (const modelUrl of MODEL_URLS) try {
		landmarker = await FaceLandmarker.createFromOptions(files, {
			baseOptions: {
				modelAssetPath: modelUrl,
				delegate: "CPU"
			},
			runningMode: "VIDEO",
			numFaces: MAX_FACES,
			minFaceDetectionConfidence: .3,
			minFacePresenceConfidence: .3,
			minTrackingConfidence: .3,
			outputFaceBlendshapes: true,
			outputFacialTransformationMatrixes: true
		});
		break;
	} catch (error) {
		lastError = error;
	}
	if (!landmarker) throw lastError ?? /* @__PURE__ */ new Error("Could not initialize Face Landmarker model.");
	let lastTimestamp = 0;
	return {
		detect(video, timeMs) {
			if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < 2) return [];
			const ts = Math.max(lastTimestamp + 1, Math.floor(timeMs));
			lastTimestamp = ts;
			let result;
			try {
				result = landmarker.detectForVideo(video, ts);
			} catch {
				return [];
			}
			const faces = [];
			result.faceLandmarks.forEach((landmarks, index) => {
				let minX = 1;
				let minY = 1;
				let maxX = 0;
				let maxY = 0;
				for (const point of landmarks) {
					minX = Math.min(minX, point.x);
					minY = Math.min(minY, point.y);
					maxX = Math.max(maxX, point.x);
					maxY = Math.max(maxY, point.y);
				}
				if (maxX <= minX || maxY <= minY) return;
				const scores = /* @__PURE__ */ new Map();
				for (const category of result.faceBlendshapes[index]?.categories ?? []) scores.set(category.categoryName, category.score);
				const score = (name) => scores.get(name) ?? 0;
				const lookLeft = (score("eyeLookOutLeft") + score("eyeLookInRight")) / 2;
				const lookRight = (score("eyeLookInLeft") + score("eyeLookOutRight")) / 2;
				const lookUp = (score("eyeLookUpLeft") + score("eyeLookUpRight")) / 2;
				const lookDown = (score("eyeLookDownLeft") + score("eyeLookDownRight")) / 2;
				const matrix = result.facialTransformationMatrixes[index]?.data ?? [];
				const toDegrees = 180 / Math.PI;
				const yaw = matrix.length >= 11 ? Math.atan2(matrix[8] ?? 0, matrix[10] ?? 1) * toDegrees : 0;
				const pitch = matrix.length >= 10 ? Math.asin(Math.max(-1, Math.min(1, -(matrix[9] ?? 0)))) * toDegrees : 0;
				faces.push({
					box: {
						x: minX,
						y: minY,
						width: maxX - minX,
						height: maxY - minY
					},
					signals: {
						yawDegrees: Number.isFinite(yaw) ? yaw : 0,
						pitchDegrees: Number.isFinite(pitch) ? pitch : 0,
						gazeOffset: Math.max(lookLeft, lookRight, lookUp, lookDown * .85),
						eyeClosure: (score("eyeBlinkLeft") + score("eyeBlinkRight")) / 2
					}
				});
			});
			return faces;
		},
		close: () => landmarker.close()
	};
}
var FORGET_AFTER_MS = 3e3;
function createTracker() {
	return {
		tracks: [],
		nextId: 1
	};
}
function centre(box) {
	return {
		x: box.x + box.width / 2,
		y: box.y + box.height / 2
	};
}
/** Updates the tracker with the faces found in the newest frame. */
function updateTracks(state, faces, now) {
	const pairs = [];
	for (const track of state.tracks) faces.forEach((face, faceIndex) => {
		const a = centre(track.box);
		const b = centre(face.box);
		const distance = Math.hypot(a.x - b.x, a.y - b.y);
		if (distance <= Math.max(track.box.width, face.box.width) * 1.2) pairs.push({
			track,
			faceIndex,
			distance
		});
	});
	pairs.sort((a, b) => a.distance - b.distance);
	const usedTracks = /* @__PURE__ */ new Set();
	const usedFaces = /* @__PURE__ */ new Set();
	for (const pair of pairs) {
		if (usedTracks.has(pair.track.id) || usedFaces.has(pair.faceIndex)) continue;
		const face = faces[pair.faceIndex];
		if (!face) continue;
		usedTracks.add(pair.track.id);
		usedFaces.add(pair.faceIndex);
		applyObservation(pair.track, face, now);
	}
	faces.forEach((face, faceIndex) => {
		if (usedFaces.has(faceIndex)) return;
		const track = {
			id: state.nextId++,
			box: face.box,
			signals: face.signals,
			status: "attentive",
			lastSeen: now,
			eyesClosedSince: null,
			lowSince: null,
			persistentLowSeconds: 0,
			frames: 0,
			attentiveFrames: 0
		};
		applyObservation(track, face, now);
		state.tracks.push(track);
	});
	state.tracks = state.tracks.filter((track) => now - track.lastSeen <= FORGET_AFTER_MS);
}
function applyObservation(track, face, now) {
	track.box = face.box;
	track.signals = face.signals;
	track.lastSeen = now;
	if (eyesClosed(face.signals)) track.eyesClosedSince ??= now;
	else track.eyesClosedSince = null;
	const closedSeconds = track.eyesClosedSince === null ? 0 : (now - track.eyesClosedSince) / 1e3;
	track.status = statusFor(face.signals, closedSeconds);
	if (track.status !== "attentive") {
		track.lowSince ??= now;
		track.persistentLowSeconds = Math.max(0, (now - track.lowSince) / 1e3);
	} else {
		track.lowSince = null;
		track.persistentLowSeconds = 0;
	}
	track.frames++;
	if (track.status === "attentive") track.attentiveFrames++;
}
/** True when a single anonymous student has been distracted/drowsy continuously past threshold. */
function isStudentPersistentlyLow(track) {
	return track.persistentLowSeconds >= ATTENTION_RULES.studentLowAlertAfterSeconds;
}
/** Share of the session a student has been attentive, 0–100. */
function sessionAttentionPercent(track) {
	return track.frames === 0 ? 0 : track.attentiveFrames / track.frames * 100;
}
/** Reads the box colours from the design tokens in src/styles.css. */
function readFeedColours() {
	const styles = getComputedStyle(document.documentElement);
	const read = (name) => styles.getPropertyValue(name).trim();
	return {
		attentive: read("--feed-attentive") || "#22c55e",
		distracted: read("--feed-distracted") || "#ef4444",
		drowsy: read("--feed-drowsy") || "#eab308",
		label: read("--feed-label") || "#111827"
	};
}
var PATCH = 8;
var patchCanvas = null;
var SMALL_WIDTH = 56;
var smallCanvas = null;
function drawFeed(canvas, video, tracks, blur, colours, showIds, mirror = false) {
	const width = video.videoWidth;
	const height = video.videoHeight;
	const context = canvas.getContext("2d");
	if (!context || width === 0 || height === 0) return;
	if (canvas.width !== width) canvas.width = width;
	if (canvas.height !== height) canvas.height = height;
	context.save();
	if (mirror) {
		context.translate(width, 0);
		context.scale(-1, 1);
	}
	if (blur === "all") {
		smallCanvas ??= document.createElement("canvas");
		const smallHeight = Math.max(1, Math.round(SMALL_WIDTH * height / width));
		smallCanvas.width = SMALL_WIDTH;
		smallCanvas.height = smallHeight;
		smallCanvas.getContext("2d")?.drawImage(video, 0, 0, SMALL_WIDTH, smallHeight);
		context.imageSmoothingEnabled = true;
		context.drawImage(smallCanvas, 0, 0, SMALL_WIDTH, smallHeight, 0, 0, width, height);
	} else context.drawImage(video, 0, 0, width, height);
	context.restore();
	const lineWidth = Math.max(2, width / 320);
	const fontSize = Math.max(12, Math.round(width / 58));
	context.font = `600 ${fontSize}px "IBM Plex Sans", sans-serif`;
	context.textBaseline = "middle";
	for (const track of tracks) {
		const padX = track.box.width * .18;
		const padY = track.box.height * .18;
		const rawX = track.box.x - padX;
		const rawW = track.box.width + padX * 2;
		const normalizedX = mirror ? 1 - (rawX + rawW) : rawX;
		const x = Math.max(0, normalizedX * width);
		const y = Math.max(0, (track.box.y - padY) * height);
		const boxWidth = Math.min(width - x, rawW * width);
		const boxHeight = Math.min(height - y, (track.box.height + padY * 2) * height);
		if (boxWidth <= 0 || boxHeight <= 0) continue;
		if (blur === "faces") {
			const srcX = Math.max(0, rawX * width);
			const srcW = Math.min(width - srcX, rawW * width);
			if (srcW > 0) {
				patchCanvas ??= document.createElement("canvas");
				patchCanvas.width = PATCH;
				patchCanvas.height = PATCH;
				const patch = patchCanvas.getContext("2d");
				if (patch) {
					patch.save();
					if (mirror) {
						patch.translate(PATCH, 0);
						patch.scale(-1, 1);
					}
					patch.drawImage(video, srcX, y, srcW, boxHeight, 0, 0, PATCH, PATCH);
					patch.restore();
					context.imageSmoothingEnabled = true;
					context.drawImage(patchCanvas, 0, 0, PATCH, PATCH, x, y, boxWidth, boxHeight);
				}
			}
		}
		const colour = colours[track.status];
		context.strokeStyle = colour;
		context.lineWidth = lineWidth;
		context.strokeRect(x, y, boxWidth, boxHeight);
		const status = statusLabels[track.status];
		const yaw = Math.round(mirror ? -track.signals.yawDegrees : track.signals.yawDegrees);
		const pitch = Math.round(track.signals.pitchDegrees);
		const text = showIds ? `${anonymousLabel(track.id).replace("Student ", "")} ${status} · ${yaw}°/${pitch}°` : status;
		const labelHeight = fontSize * 1.5;
		const labelWidth = context.measureText(text).width + fontSize * .8;
		const labelX = Math.min(Math.max(0, x - lineWidth / 2), Math.max(0, width - labelWidth));
		const labelY = y >= labelHeight ? y - labelHeight : y;
		context.fillStyle = colour;
		context.fillRect(labelX, labelY, labelWidth, labelHeight);
		context.fillStyle = colours.label;
		context.fillText(text, labelX + fontSize * .4, labelY + labelHeight / 2);
	}
}
var ZERO_CAL = {
	yawOffset: 0,
	pitchOffset: 0
};
var OFF = {
	phase: "off",
	source: "webcam",
	error: null,
	isPermissionError: false,
	modelStatus: "idle",
	modelError: null,
	previewOnly: false,
	lighting: "unknown",
	connected: false,
	fps: 0,
	elapsedSeconds: 0,
	students: [],
	persistentLowCount: 0,
	classPercent: null,
	gazeOnBoard: 0,
	gazeAway: 0,
	headFocused: 0,
	headTurned: 0,
	drowsy: 0,
	lowSeconds: 0,
	promptVisible: false,
	savedSessionId: null,
	calibration: ZERO_CAL
};
function friendlySourceError(error, source) {
	if (error instanceof DOMException) {
		if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") return {
			message: source === "screen" ? "Screen/tab sharing was cancelled or denied. Choose a meeting tab or window to share." : "Camera permission was denied. Allow camera access in your browser site settings, or open this app in a new browser tab. You can also switch to Video file or Meeting tab above.",
			perm: true
		};
		if (error.name === "NotFoundError" || error.name === "DevicesNotFoundError") return {
			message: "No camera device was found on this computer. Connect a webcam, or switch to Video file / Meeting tab above.",
			perm: false
		};
		if (error.name === "NotReadableError" || error.name === "TrackStartError") return {
			message: "Your camera is already being used by another app or tab (Zoom, Meet, or another window). Close it and try again, or use Meeting tab / Video file.",
			perm: false
		};
		if (error.name === "SecurityError") return {
			message: "Camera access is blocked in this embedded window. Open the app in a new browser tab over HTTPS, or use Video file mode.",
			perm: true
		};
		if (error.name === "OverconstrainedError" || error.name === "ConstraintNotSatisfiedError") return {
			message: "The selected camera could not match the requested video format. Try switching to Default camera.",
			perm: false
		};
	}
	return {
		message: error instanceof Error ? `Could not start ${source}: ${error.message}` : `Could not connect to the ${source}. Check permissions or try Video file mode.`,
		perm: false
	};
}
async function openCameraStream(deviceId) {
	const attempts = [];
	if (deviceId) {
		attempts.push({
			video: {
				deviceId: { exact: deviceId },
				width: { ideal: 1280 },
				height: { ideal: 720 }
			},
			audio: false
		});
		attempts.push({
			video: { deviceId: { exact: deviceId } },
			audio: false
		});
	}
	attempts.push({
		video: {
			facingMode: "user",
			width: { ideal: 1280 },
			height: { ideal: 720 }
		},
		audio: false
	});
	attempts.push({
		video: { facingMode: "user" },
		audio: false
	});
	attempts.push({
		video: true,
		audio: false
	});
	let lastError;
	for (const constraints of attempts) try {
		return await navigator.mediaDevices.getUserMedia(constraints);
	} catch (error) {
		lastError = error;
		if (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "PermissionDeniedError" || error.name === "NotFoundError" || error.name === "DevicesNotFoundError" || error.name === "NotReadableError" || error.name === "TrackStartError" || error.name === "SecurityError")) throw error;
	}
	throw lastError;
}
function waitForVideoMetadata(video, timeoutMs = 4e3) {
	if (video.readyState >= 1) return Promise.resolve();
	return new Promise((resolve) => {
		const timer = window.setTimeout(done, timeoutMs);
		function done() {
			window.clearTimeout(timer);
			video.removeEventListener("loadedmetadata", done);
			video.removeEventListener("canplay", done);
			resolve();
		}
		video.addEventListener("loadedmetadata", done, { once: true });
		video.addEventListener("canplay", done, { once: true });
	});
}
function useAttentionMonitor(batchId, blur, showIds, mirror, deviceId, workflowSessionId) {
	const videoRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const runRef = (0, import_react.useRef)(null);
	const blurRef = (0, import_react.useRef)(blur);
	const showIdsRef = (0, import_react.useRef)(showIds);
	const mirrorRef = (0, import_react.useRef)(mirror);
	const calRef = (0, import_react.useRef)(ZERO_CAL);
	const [snapshot, setSnapshot] = (0, import_react.useState)(OFF);
	const [cameras, setCameras] = (0, import_react.useState)([]);
	const [calibration, setCalibration] = (0, import_react.useState)(ZERO_CAL);
	blurRef.current = blur;
	showIdsRef.current = showIds;
	mirrorRef.current = mirror;
	const refreshCameras = (0, import_react.useCallback)(async () => {
		if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
		try {
			const videoDevices = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "videoinput").map((d, index) => ({
				deviceId: d.deviceId,
				label: d.label || `Camera ${index + 1}`
			}));
			setCameras(videoDevices);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		refreshCameras();
	}, [refreshCameras]);
	const finishRun = (0, import_react.useCallback)((run, saveReport) => {
		run.cancelled = true;
		if (run.rafId) window.cancelAnimationFrame(run.rafId);
		run.detector?.close();
		run.detector = null;
		run.stream?.getTracks().forEach((track) => {
			track.onended = null;
			track.stop();
		});
		run.stream = null;
		if (videoRef.current) {
			videoRef.current.pause();
			videoRef.current.srcObject = null;
			videoRef.current.removeAttribute("src");
			videoRef.current.onended = null;
			videoRef.current.load();
		}
		if (run.objectUrl) {
			URL.revokeObjectURL(run.objectUrl);
			run.objectUrl = null;
		}
		if (runRef.current === run) runRef.current = null;
		if (!saveReport || run.previewOnly || !run.batchId) return null;
		const validReadings = run.samples.filter((value) => value !== null);
		if (validReadings.length === 0) return null;
		const intervalSeconds = run.samples.length < 60 ? 1 : 5;
		const report = {
			id: `live-${run.started.getTime()}`,
			batchId: run.batchId,
			date: localIsoDate(run.started),
			startMinute: run.started.getHours() * 60 + run.started.getMinutes(),
			intervalSeconds,
			attention: bucketSamples(run.samples, intervalSeconds),
			source: "live"
		};
		addLiveSession(report);
		const headTotal = run.headFocusedCount + run.headTurnedCount;
		const gazeTotal = run.gazeOnCount + run.gazeAwayCount;
		const analytics = {
			sessionId: run.workflowSessionId ?? report.id,
			headPoseFocusedPercent: headTotal > 0 ? run.headFocusedCount / headTotal * 100 : 0,
			headPoseTurnedPercent: headTotal > 0 ? run.headTurnedCount / headTotal * 100 : 0,
			gazeOnBoardPercent: gazeTotal > 0 ? run.gazeOnCount / gazeTotal * 100 : null,
			gazeAwayPercent: gazeTotal > 0 ? run.gazeAwayCount / gazeTotal * 100 : null,
			eyeClosureRatePercent: run.totalObsCount > 0 ? Math.round(run.eyeClosedObsCount / run.totalObsCount * 1e3) / 10 : 0,
			drowsyEventsCount: run.drowsyEventsCount,
			avgFps: run.fpsSamples > 0 ? Math.round(run.fpsSum / run.fpsSamples) : 0,
			avgConfidencePercent: null,
			uncertainDetectionsCount: report.attention.filter((v) => v === null).length,
			totalReadings: report.attention.length,
			validReadings: validReadings.length,
			dataOrigin: "live"
		};
		if (run.workflowSessionId) completeMonitoringSession(run.workflowSessionId, {
			reportId: report.id,
			analytics
		});
		else {
			const auto = startMonitoringSession({
				classId: run.batchId,
				title: "Live Classroom Session",
				videoSource: run.source,
				cameraId: deviceId || "default",
				cameraLabel: run.source === "screen" ? "Online meeting tab" : run.source === "file" ? "Video file" : "Live webcam",
				consentConfirmed: true,
				privacyAcknowledged: true
			});
			if (auto.session) completeMonitoringSession(auto.session.id, {
				reportId: report.id,
				analytics: {
					...analytics,
					sessionId: auto.session.id
				}
			});
			else saveSessionAnalytics(analytics);
		}
		return report.id;
	}, [deviceId]);
	const loadDetectorForRun = (0, import_react.useCallback)(async (run) => {
		run.modelStatus = "loading";
		run.modelError = null;
		setSnapshot((prev) => ({
			...prev,
			modelStatus: "loading",
			modelError: null
		}));
		try {
			const detector = await loadFaceDetector();
			if (run.cancelled) {
				detector.close();
				return;
			}
			run.detector = detector;
			run.modelStatus = "ready";
			run.modelError = null;
			setSnapshot((prev) => ({
				...prev,
				modelStatus: "ready",
				modelError: null
			}));
		} catch (error) {
			if (run.cancelled) return;
			const message = error instanceof Error ? error.message : "Face detection model could not be loaded.";
			run.modelStatus = "error";
			run.modelError = `Video feed is connected, but the on-device face model could not load (${message}).`;
			setSnapshot((prev) => ({
				...prev,
				modelStatus: "error",
				modelError: run.modelError
			}));
		}
	}, []);
	const retryModel = (0, import_react.useCallback)(() => {
		const run = runRef.current;
		if (!run || run.cancelled || run.modelStatus === "loading" || run.detector) return;
		loadDetectorForRun(run);
	}, [loadDetectorForRun]);
	const calibrateAngle = (0, import_react.useCallback)(() => {
		const run = runRef.current;
		if (!run || !run.hasFaceSample) return false;
		const next = {
			yawOffset: Math.round(run.rawYawAvg * 10) / 10,
			pitchOffset: Math.round(run.rawPitchAvg * 10) / 10
		};
		calRef.current = next;
		setCalibration(next);
		return true;
	}, []);
	const resetCalibration = (0, import_react.useCallback)(() => {
		calRef.current = ZERO_CAL;
		setCalibration(ZERO_CAL);
	}, []);
	const stop = (0, import_react.useCallback)(() => {
		const run = runRef.current;
		if (!run) return;
		const savedSessionId = finishRun(run, true);
		setSnapshot({
			...OFF,
			source: run.source,
			savedSessionId,
			calibration: calRef.current
		});
	}, [finishRun]);
	const start = (0, import_react.useCallback)(async (options) => {
		if (runRef.current) return;
		const source = options?.source ?? "webcam";
		const previewOnly = Boolean(options?.previewOnly);
		if (source === "webcam" && (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia)) {
			setSnapshot({
				...OFF,
				source,
				phase: "error",
				isPermissionError: true,
				previewOnly,
				calibration: calRef.current,
				error: "This browser window does not expose live camera access. Open this app in a new HTTPS tab, or switch to Video file / Meeting tab mode."
			});
			return;
		}
		if (source === "screen" && (typeof navigator === "undefined" || !navigator.mediaDevices?.getDisplayMedia)) {
			setSnapshot({
				...OFF,
				source,
				phase: "error",
				isPermissionError: false,
				previewOnly,
				calibration: calRef.current,
				error: "Screen/tab sharing is not supported in this browser. Try desktop Chrome/Edge or upload a recorded Video file instead."
			});
			return;
		}
		if (source === "file" && !options?.file) {
			setSnapshot({
				...OFF,
				source,
				phase: "error",
				previewOnly,
				calibration: calRef.current,
				error: "Select a video file (.mp4, .webm, or .mov) first."
			});
			return;
		}
		const nowMs = performance_default.now();
		const run = {
			cancelled: false,
			rafId: 0,
			source,
			stream: null,
			objectUrl: null,
			detector: null,
			modelStatus: "idle",
			modelError: null,
			previewOnly,
			lighting: "unknown",
			tracker: createTracker(),
			colours: readFeedColours(),
			started: /* @__PURE__ */ new Date(),
			startedMs: nowMs,
			lastSecondMs: nowMs,
			lastDetectMs: 0,
			lastLightMs: 0,
			lastUiPushMs: 0,
			frameTimestamps: [],
			rawYawAvg: 0,
			rawPitchAvg: 0,
			hasFaceSample: false,
			samples: [],
			batchId,
			workflowSessionId: workflowSessionId ?? null,
			dismissedAtLow: false,
			headFocusedCount: 0,
			headTurnedCount: 0,
			gazeOnCount: 0,
			gazeAwayCount: 0,
			eyeClosedObsCount: 0,
			totalObsCount: 0,
			drowsyEventsCount: 0,
			lastDrowsyAlertMs: 0,
			lowAlertLogged: false,
			lightingAlertLogged: false,
			fpsSum: 0,
			fpsSamples: 0
		};
		runRef.current = run;
		setSnapshot({
			...OFF,
			source,
			phase: "starting",
			previewOnly,
			calibration: calRef.current
		});
		const video = videoRef.current;
		if (!video) {
			finishRun(run, false);
			setSnapshot({
				...OFF,
				source,
				phase: "error",
				previewOnly,
				error: "Video element unavailable. Refresh the page and try again."
			});
			return;
		}
		try {
			if (source === "file" && options?.file) {
				const url = URL.createObjectURL(options.file);
				run.objectUrl = url;
				video.srcObject = null;
				video.src = url;
				video.loop = false;
				video.muted = true;
				video.playsInline = true;
				video.onended = () => {
					if (runRef.current === run) {
						const savedId = finishRun(run, true);
						setSnapshot({
							...OFF,
							source,
							savedSessionId: savedId,
							calibration: calRef.current
						});
					}
				};
				await waitForVideoMetadata(video);
				await video.play();
			} else {
				const stream = source === "screen" ? await navigator.mediaDevices.getDisplayMedia({
					video: { frameRate: {
						ideal: 15,
						max: 30
					} },
					audio: false
				}) : await openCameraStream(deviceId);
				if (run.cancelled) {
					stream.getTracks().forEach((t) => t.stop());
					return;
				}
				run.stream = stream;
				const videoTrack = stream.getVideoTracks()[0];
				if (videoTrack) videoTrack.onended = () => {
					if (runRef.current === run) {
						const savedId = finishRun(run, true);
						setSnapshot({
							...OFF,
							source,
							savedSessionId: savedId,
							calibration: calRef.current
						});
					}
				};
				if (source === "webcam") refreshCameras();
				video.removeAttribute("src");
				video.srcObject = stream;
				video.muted = true;
				video.playsInline = true;
				await waitForVideoMetadata(video);
				try {
					await video.play();
				} catch (playErr) {
					if (!stream.active) throw playErr;
				}
			}
		} catch (error) {
			const wasCancelled = run.cancelled;
			finishRun(run, false);
			if (!wasCancelled) {
				const { message, perm } = friendlySourceError(error, source);
				setSnapshot({
					...OFF,
					source,
					phase: "error",
					isPermissionError: perm,
					previewOnly,
					calibration: calRef.current,
					error: message
				});
			}
			return;
		}
		setSnapshot({
			...OFF,
			source,
			phase: "live",
			connected: true,
			previewOnly,
			modelStatus: previewOnly ? "idle" : "loading",
			calibration: calRef.current
		});
		if (!previewOnly) loadDetectorForRun(run);
		const tick = (frameTime) => {
			if (run.cancelled) return;
			run.rafId = window.requestAnimationFrame(tick);
			const activeVideo = videoRef.current;
			const canvas = canvasRef.current;
			if (!activeVideo || !canvas || activeVideo.readyState < 2) return;
			if (frameTime - run.lastDetectMs < 70) return;
			run.lastDetectMs = frameTime;
			const cal = calRef.current;
			const shouldMirror = run.source === "webcam" && mirrorRef.current;
			if (frameTime - run.lastLightMs >= 1e3) {
				run.lastLightMs = frameTime;
				run.lighting = measureLighting(activeVideo);
			}
			if (run.detector && !run.previewOnly) {
				const rawFaces = run.detector.detect(activeVideo, frameTime);
				if (rawFaces.length > 0) {
					run.rawYawAvg = rawFaces.reduce((sum, f) => sum + f.signals.yawDegrees, 0) / rawFaces.length;
					run.rawPitchAvg = rawFaces.reduce((sum, f) => sum + f.signals.pitchDegrees, 0) / rawFaces.length;
					run.hasFaceSample = true;
				} else run.hasFaceSample = false;
				const calibratedFaces = rawFaces.map((face) => ({
					...face,
					signals: {
						...face.signals,
						yawDegrees: face.signals.yawDegrees - cal.yawOffset,
						pitchDegrees: face.signals.pitchDegrees - cal.pitchOffset
					}
				}));
				updateTracks(run.tracker, calibratedFaces, frameTime);
			}
			drawFeed(canvas, activeVideo, run.detector && !run.previewOnly ? run.tracker.tracks : [], blurRef.current, run.colours, showIdsRef.current, shouldMirror);
			run.frameTimestamps.push(frameTime);
			while (run.frameTimestamps.length > 0 && frameTime - (run.frameTimestamps[0] ?? 0) > 1e3) run.frameTimestamps.shift();
			const fps = run.frameTimestamps.length;
			const tracks = run.detector && !run.previewOnly ? run.tracker.tracks : [];
			const statuses = tracks.map((t) => t.status);
			const classPercent = run.detector && !run.previewOnly ? classAttentionPercent(statuses) : null;
			if (run.detector && !run.previewOnly && frameTime - run.lastSecondMs >= 1e3) {
				run.lastSecondMs = frameTime;
				run.samples.push(classPercent);
				run.fpsSum += fps;
				run.fpsSamples += 1;
				for (const t of tracks) {
					run.totalObsCount += 1;
					if (headFocused(t.signals)) run.headFocusedCount += 1;
					else run.headTurnedCount += 1;
					if (gazeOnBoard(t.signals)) run.gazeOnCount += 1;
					else run.gazeAwayCount += 1;
					if (t.signals.eyeClosure > ATTENTION_RULES.eyeClosedAbove) run.eyeClosedObsCount += 1;
				}
				const drowsyNow = tracks.filter((t) => t.status === "drowsy").length;
				if (drowsyNow > 0 && frameTime - run.lastDrowsyAlertMs >= 15e3) {
					run.drowsyEventsCount += drowsyNow;
					run.lastDrowsyAlertMs = frameTime;
					if (run.workflowSessionId) addSessionAlert({
						sessionId: run.workflowSessionId,
						classId: run.batchId,
						type: "eye-closure",
						description: `Drowsiness / eye-closure cue detected for ${drowsyNow} position(s).`,
						timestamp: (/* @__PURE__ */ new Date()).toISOString(),
						elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1e3),
						threshold: `Eyes closed > ${ATTENTION_RULES.drowsyAfterSeconds}s`,
						durationSeconds: Math.ceil(ATTENTION_RULES.drowsyAfterSeconds),
						reviewStatus: "pending",
						dataOrigin: "live"
					});
				}
				if ((run.lighting === "dim" || run.lighting === "backlit") && !run.lightingAlertLogged && run.workflowSessionId) {
					run.lightingAlertLogged = true;
					addSessionAlert({
						sessionId: run.workflowSessionId,
						classId: run.batchId,
						type: "lighting",
						description: run.lighting === "dim" ? "Low room lighting detected; detection reliability may be reduced." : "Strong backlighting detected; adjust camera angle or curtains.",
						timestamp: (/* @__PURE__ */ new Date()).toISOString(),
						elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1e3),
						threshold: "Lighting quality probe",
						durationSeconds: 0,
						reviewStatus: "pending",
						dataOrigin: "live"
					});
				}
			}
			const lowSeconds = lowAttentionRunSeconds(run.samples);
			if (lowSeconds === 0) {
				run.dismissedAtLow = false;
				run.lowAlertLogged = false;
			}
			const promptVisible = !run.previewOnly && isSustainedLowAttention(run.samples) && !run.dismissedAtLow;
			if (!run.previewOnly && isSustainedLowAttention(run.samples) && !run.lowAlertLogged && run.workflowSessionId) {
				run.lowAlertLogged = true;
				addSessionAlert({
					sessionId: run.workflowSessionId,
					classId: run.batchId,
					type: "sustained-low-engagement",
					description: `Class visual engagement estimate stayed below ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${lowSeconds}s.`,
					timestamp: (/* @__PURE__ */ new Date()).toISOString(),
					elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1e3),
					threshold: `< ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${ATTENTION_RULES.lowAttentionAfterSeconds}s`,
					durationSeconds: lowSeconds,
					reviewStatus: "pending",
					dataOrigin: "live"
				});
			}
			if (frameTime - run.lastUiPushMs < 140) return;
			run.lastUiPushMs = frameTime;
			const students = tracks.map((track) => ({
				id: track.id,
				label: anonymousLabel(track.id),
				status: track.status,
				sessionPercent: sessionAttentionPercent(track),
				yaw: Math.round(shouldMirror ? -track.signals.yawDegrees : track.signals.yawDegrees),
				pitch: Math.round(track.signals.pitchDegrees),
				gazeOffset: Math.round(track.signals.gazeOffset * 100) / 100,
				eyeClosure: Math.round(track.signals.eyeClosure * 100) / 100,
				lowSeconds: Math.floor(track.persistentLowSeconds),
				persistentLow: isStudentPersistentlyLow(track)
			}));
			setSnapshot({
				phase: "live",
				source: run.source,
				error: null,
				isPermissionError: false,
				modelStatus: run.modelStatus,
				modelError: run.modelError,
				previewOnly: run.previewOnly,
				lighting: run.lighting,
				connected: true,
				fps,
				elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1e3),
				students,
				persistentLowCount: students.filter((s) => s.persistentLow).length,
				classPercent,
				gazeOnBoard: tracks.filter((t) => gazeOnBoard(t.signals)).length,
				gazeAway: tracks.filter((t) => !gazeOnBoard(t.signals)).length,
				headFocused: tracks.filter((t) => headFocused(t.signals)).length,
				headTurned: tracks.filter((t) => !headFocused(t.signals)).length,
				drowsy: tracks.filter((t) => t.status === "drowsy").length,
				lowSeconds,
				promptVisible,
				savedSessionId: null,
				calibration: cal
			});
		};
		run.rafId = window.requestAnimationFrame(tick);
	}, [
		batchId,
		deviceId,
		finishRun,
		loadDetectorForRun,
		refreshCameras,
		workflowSessionId
	]);
	const dismissPrompt = (0, import_react.useCallback)(() => {
		if (runRef.current) runRef.current.dismissedAtLow = true;
		setSnapshot((prev) => ({
			...prev,
			promptVisible: false
		}));
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (runRef.current) finishRun(runRef.current, false);
		};
	}, [finishRun]);
	return {
		snapshot,
		videoRef,
		canvasRef,
		cameras,
		calibration,
		start,
		stop,
		retryModel,
		calibrateAngle,
		resetCalibration,
		dismissPrompt
	};
}
function LiveMonitorPage() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	const user = useAuth();
	const batches = useBatches();
	const workflowSessions = useMonitoringSessions();
	const allAlerts = useSessionAlerts();
	const activeWorkflowSession = search.session ? workflowSessions.find((s) => s.id === search.session) : workflowSessions.find((s) => s.status === "active" && (!search.class || s.classId === search.class));
	const batch = batches.find((item) => item.id === (activeWorkflowSession?.classId ?? search.class)) ?? batches.find((item) => item.id === "b1") ?? batches[0];
	const fileInputRef = (0, import_react.useRef)(null);
	const [sourceMode, setSourceMode] = (0, import_react.useState)(activeWorkflowSession?.videoSource ?? "webcam");
	const [deviceId, setDeviceId] = (0, import_react.useState)("");
	const [mirror, setMirror] = (0, import_react.useState)(true);
	const [anonymized, setAnonymized] = (0, import_react.useState)(true);
	const [seeding, setSeeding] = (0, import_react.useState)(false);
	const { settings, consent } = usePrivacyState();
	const blur = anonymized ? "all" : settings.blurFaces ? "faces" : "none";
	const unlocked = Boolean(batch && cameraUnlocked(consent.find((record) => record.batchId === batch.id)));
	const linkedAlertCount = activeWorkflowSession ? allAlerts.filter((a) => a.sessionId === activeWorkflowSession.id).length : 0;
	const { snapshot, videoRef, canvasRef, cameras, calibration, start, stop, retryModel, calibrateAngle, resetCalibration, dismissPrompt } = useAttentionMonitor(batch?.id ?? "", blur, !settings.aggregateOnly, mirror, deviceId, activeWorkflowSession?.id);
	const live = snapshot.phase === "live";
	const busy = live || snapshot.phase === "starting";
	const calibrated = calibration.yawOffset !== 0 || calibration.pitchOffset !== 0;
	const modelReady = live && !snapshot.previewOnly && snapshot.modelStatus === "ready";
	const openHref = typeof window !== "undefined" ? window.location.href : void 0;
	const statusTone = snapshot.phase === "error" ? "danger" : live ? snapshot.modelStatus === "error" ? "warning" : "success" : snapshot.phase === "starting" ? "warning" : "neutral";
	const statusText = live ? snapshot.previewOnly ? `Preview live • ${snapshot.fps} FPS` : snapshot.modelStatus === "loading" ? "Feed live • Loading model…" : snapshot.modelStatus === "error" ? "Feed live • Model unavailable" : `On-device • ${snapshot.fps} FPS` : snapshot.phase === "starting" ? "Connecting…" : snapshot.phase === "error" ? "Connection error" : "Ready";
	function handleStartPrimary(previewOnly) {
		if (sourceMode === "file") {
			fileInputRef.current?.click();
			return;
		}
		start({
			source: sourceMode,
			previewOnly
		});
	}
	function handleFileSelected(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		start({
			source: "file",
			file,
			previewOnly: !unlocked
		});
	}
	function handleCalibrate() {
		if (calibrateAngle()) toast.success("Camera angle calibrated", { description: "Current facing direction is now treated as looking at the board." });
		else toast.error("No face detected to calibrate", { description: "Face the board/camera clearly, then press Calibrate angle." });
	}
	async function handleLoadStarter() {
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
	const startLabel = sourceMode === "screen" ? "Share meeting tab" : sourceMode === "file" ? "Choose video file" : "Start live camera";
	const StartIcon = sourceMode === "screen" ? Monitor : sourceMode === "file" ? Film : Video;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "sr-only",
			children: "Live Monitor"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			ref: fileInputRef,
			type: "file",
			accept: "video/*",
			className: "sr-only",
			onChange: handleFileSelected
		}),
		activeWorkflowSession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-success bg-card px-3 py-2 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-x-3 gap-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-foreground",
						children: batch?.name ?? "Class"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: activeWorkflowSession.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground",
						children: [
							"Started",
							" ",
							new Date(activeWorkflowSession.startedAt).toLocaleTimeString([], {
								hour: "numeric",
								minute: "2-digit"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/alerts",
						search: { session: activeWorkflowSession.id },
						className: "font-medium text-brand hover:underline",
						children: [
							linkedAlertCount,
							" ",
							linkedAlertCount === 1 ? "alert" : "alerts"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/attention-analytics",
						search: { session: activeWorkflowSession.id },
						className: "font-medium text-brand hover:underline",
						children: "Analytics"
					})
				]
			}), activeWorkflowSession.status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "outline",
				size: "sm",
				className: "h-7 px-2.5 text-xs",
				onClick: () => {
					if (busy) stop();
					else completeMonitoringSession(activeWorkflowSession.id);
					toast.success("Session ended");
				},
				children: "End Session"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border bg-card px-3 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: batch?.id ?? "",
					disabled: busy || batches.length === 0,
					onValueChange: (id) => navigate({
						to: ".",
						search: { class: id },
						replace: true
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						"aria-label": "Class",
						className: "h-9 w-full @xl:w-56",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {
							placeholder: batches.length === 0 ? "No classes yet" : "Choose a class",
							children: batch?.name
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: batches.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: item.id,
						children: item.name
					}, item.id)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: sourceMode,
					disabled: busy,
					onValueChange: (val) => setSourceMode(val),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						"aria-label": "Video source",
						className: "h-9 w-full @xl:w-44",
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
				}),
				sourceMode === "webcam" && cameras.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: deviceId || "default",
					disabled: busy,
					onValueChange: (val) => setDeviceId(val === "default" ? "" : val),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						"aria-label": "Camera device",
						className: "h-9 w-full @xl:w-44",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Default camera" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: "default",
						children: "Default camera"
					}), cameras.map((cam) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: cam.deviceId,
						children: cam.label
					}, cam.deviceId))] })]
				}),
				busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "h-9",
					onClick: stop,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, {
						className: "size-4",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					}), snapshot.previewOnly ? "Stop preview" : "Stop monitor"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						className: "h-9",
						disabled: sourceMode !== "file" && !unlocked,
						onClick: () => handleStartPrimary(false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StartIcon, {
							className: "size-4",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), sourceMode === "file" && !unlocked ? "Preview video file" : startLabel]
					}), !unlocked && sourceMode !== "file" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "h-9",
						onClick: () => handleStartPrimary(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
							className: "size-4",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						}), sourceMode === "screen" ? "Preview tab" : "Preview camera"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: statusTone,
					className: "py-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-testid": "fps",
						children: statusText
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 @2xl:ml-auto",
					children: [
						sourceMode === "webcam" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9",
							onClick: () => setMirror((prev) => !prev),
							title: "Mirror preview horizontally for front-facing cameras",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlipHorizontal2, {
								className: "size-4",
								strokeWidth: 1.75,
								"aria-hidden": "true"
							}), mirror ? "Mirrored" : "Normal"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9",
							disabled: !modelReady,
							onClick: handleCalibrate,
							title: "Set current face direction as neutral board angle",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
								className: "size-4",
								strokeWidth: 1.75,
								"aria-hidden": "true"
							}), "Calibrate angle"]
						}),
						calibrated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-9 text-xs text-muted-foreground",
							onClick: resetCalibration,
							title: "Reset camera angle offset to 0°/0°",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
									className: "size-3.5",
									"aria-hidden": "true"
								}),
								calibration.yawOffset,
								"°/",
								calibration.pitchOffset,
								"°"
							]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border bg-card px-3 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					id: "anonymized-mode",
					checked: anonymized,
					onCheckedChange: setAnonymized
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
					htmlFor: "anonymized-mode",
					className: "flex min-w-0 items-center gap-1.5 text-xs font-normal leading-snug",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
						className: "size-4 shrink-0 text-success",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium",
						children: "Anonymized Mode:"
					}), " On-Device Only • Zero video uploaded"] })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: calibrated ? `Angle baseline: Yaw ${calibration.yawOffset}° · Pitch ${calibration.pitchOffset}°` : "Visual cues approximate attention as a teaching aid — not cognitive truth or identity."
			})]
		}),
		batches.length === 0 && !busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2.5 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"No classes are in your account yet. Use ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Preview"
				}),
				" or",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Video file"
				}),
				" above to test immediately, or add classes to save reports."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [user?.emailVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					disabled: seeding,
					onClick: () => void handleLoadStarter(),
					children: seeding ? "Loading…" : "Load starter classes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					variant: "secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/active-classes",
						children: "Manage classes"
					})
				})]
			})]
		}),
		batches.length > 0 && !unlocked && !busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2 text-sm",
			children: [
				"Attention recording is locked for this class until parent consent is logged.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/privacy-consent",
					className: "font-medium text-brand underline underline-offset-2",
					children: "Log consent"
				}),
				" ",
				"— or use ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Preview camera"
				}),
				" /",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Video file"
				}),
				" above without saving any data."
			]
		}),
		live && snapshot.previewOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 rounded-md border border-l-4 border-l-info bg-card px-3 py-2 text-sm",
			children: "Preview mode is active. No session reports are saved to the database in preview mode."
		}),
		snapshot.phase === "error" && snapshot.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "alert",
			className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-destructive bg-card px-3 py-2 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: snapshot.error }), snapshot.isPermissionError && openHref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: openHref,
					target: "_blank",
					rel: "noopener noreferrer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
						className: "size-3.5",
						"aria-hidden": "true"
					}), "Open in new tab"]
				})
			})]
		}),
		live && snapshot.modelStatus === "error" && snapshot.modelError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "alert",
			className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: snapshot.modelError }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				onClick: retryModel,
				children: "Retry face model"
			})]
		}),
		snapshot.promptVisible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeachingAidPrompt, {
				lowSeconds: snapshot.lowSeconds,
				onDismiss: dismissPrompt
			})
		}),
		snapshot.savedSessionId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 rounded-md border bg-card px-3 py-2 text-sm",
			children: [
				"Session ended. Its class-level report has been saved.",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/session-reports",
					search: { session: snapshot.savedSessionId },
					className: "font-medium text-brand underline underline-offset-2",
					children: "Open the report"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid items-start gap-4 @2xl:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveFeed, {
				videoRef,
				canvasRef,
				snapshot,
				blurFaces: blur !== "none",
				blurLocked: anonymized,
				onBlurChange: (on) => setPrivacySetting("blurFaces", on),
				onRetryModel: retryModel,
				className: "@2xl:col-span-3"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 @2xl:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttentionGauge, {
					percent: snapshot.classPercent,
					studentsInView: snapshot.students.length,
					live: modelReady
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EngagementBreakdown, { snapshot })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentTimeline, {
				snapshot,
				aggregateOnly: settings.aggregateOnly
			})
		})
	] });
}
//#endregion
export { LiveMonitorPage as component };
