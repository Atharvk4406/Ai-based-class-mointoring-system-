import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { a as cameraUnlocked, h as readinessScore, i as buildAuditLog, m as readinessChecks, n as STORAGE_FACTS, o as consentFormText } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Input } from "./input-iJSVqciW.mjs";
import { i as TooltipTrigger, n as TooltipContent, r as TooltipProvider, t as Tooltip } from "./tooltip-D7YK1gm-.mjs";
import { t as centre } from "./centre-DrrD6fo8.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Trash2 } from "../_libs/lucide-react9.mjs";
import { t as Download } from "../_libs/lucide-react10.mjs";
import { i as Copy, n as Printer, r as Lock, t as ShieldAlert } from "../_libs/lucide-react11.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react16.mjs";
import { o as useBatches } from "./batch-store-C_-EtEtj.mjs";
import { i as StatusBadge, n as ProgressBar, r as SectionCard, t as ATTENTION_RULES } from "./attention-BAO7-3cg.mjs";
import { t as PageHeader } from "./PageHeader-Cc4BUJKx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-DA3C8yk9.mjs";
import { n as clearLiveSessions, o as useLiveSessions } from "./session-store-B8YrvaeQ.mjs";
import { a as setPrivacySetting, n as logConsent, o as usePrivacyState, r as recordAudit } from "./privacy-store-oQeJrWLU.mjs";
import { t as Label } from "./label-BdthmlUV.mjs";
import { t as Switch } from "./switch-l7kTXrR1.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-Cw3of4FY.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./alert-dialog-DpNbd-xM.mjs";
import { a as deliverFile, i as DropdownMenuTrigger, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "./download-DnhdQJ8p.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-consent-D6dkQL09.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function plain(text) {
	return text.replace(/[—–]/g, "-").replace(/[·•]/g, "|");
}
function buildAuditPdf(JsPdf, log) {
	const doc = new JsPdf({
		unit: "mm",
		format: "a4"
	});
	const left = 16;
	let y = 20;
	const heading = (text) => {
		y += 4;
		doc.setFont("helvetica", "bold").setFontSize(11).setTextColor(20);
		doc.text(text, left, y);
		y += 6;
		doc.setFont("helvetica", "normal").setFontSize(10);
	};
	const line = (text) => {
		if (y > 278) {
			doc.addPage();
			y = 20;
		}
		doc.text(plain(text), left, y);
		y += 5.5;
	};
	const onOff = (on) => on ? "ON" : "OFF";
	doc.setFont("helvetica", "bold").setFontSize(15);
	doc.text("Privacy & consent audit log", left, y);
	y += 7;
	doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(90);
	doc.text(plain(`${log.centre} | generated ${log.generatedAt}`), left, y);
	y += 5;
	heading(`DPDP readiness score: ${log.readiness.scorePercent}%`);
	log.readiness.checks.forEach((check) => line(`[${check.met ? "x" : " "}] ${check.label}`));
	heading("Safeguards");
	line(`Mandatory face blurring on live feed: ${onOff(log.safeguards.faceBlurring)}`);
	line("Strict ephemeral RAM processing: ON (locked)");
	line(`Disable per-student tracking: ${onOff(log.safeguards.perStudentTrackingDisabled)}`);
	line("Teaching-aid mode (block disciplinary exports): ON (locked)");
	heading("Storage");
	line(`Video storage: ${log.storage.videoBytesStored} bytes`);
	line(`Face embeddings saved: ${log.storage.faceEmbeddingsSaved}`);
	line(`Retention policy: ${log.storage.retentionPolicy}`);
	line(`Session reports held in memory: ${log.sessionsInMemory}`);
	heading("Consent by class");
	log.consent.forEach((row) => line(`${row.class}: ${row.consents} / ${row.students} consents, notice ${row.noticeSent ? "sent" : "not sent"}, camera ${row.cameraUnlocked ? "unlocked" : "blocked"}`));
	heading("Activity in this browser session");
	if (log.events.length === 0) line("No changes recorded.");
	log.events.forEach((event) => line(`${event.at}  ${event.action}: ${event.detail}`));
	doc.setFontSize(8).setTextColor(110);
	doc.text("Self-check produced by the app from its own settings. It is not a legal certificate.", left, 290);
	return doc.output("blob");
}
function AuditLogButton() {
	const batches = useBatches();
	const { settings, consent, events } = usePrivacyState();
	const sessionsInMemory = useLiveSessions().length;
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
	function currentLog() {
		return buildAuditLog({
			centreName: centre.name,
			generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			settings,
			records: consent,
			batches,
			sessionsInMemory,
			events
		});
	}
	function download(kind) {
		const log = currentLog();
		const fileName = `compliance-audit-log-${log.generatedAt.slice(0, 10)}`;
		if (kind === "json") {
			const blob = new Blob([JSON.stringify(log, null, 2)], { type: "application/json" });
			deliverFile(blob, `${fileName}.json`);
		} else if (pdfLibrary) deliverFile(buildAuditPdf(pdfLibrary.jsPDF, log), `${fileName}.pdf`);
		recordAudit("Audit log downloaded", kind.toUpperCase());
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
			}), "Download Compliance Audit Log"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: () => download("pdf"),
			disabled: !pdfLibrary,
			children: "PDF"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
			onSelect: () => download("json"),
			children: "JSON"
		})]
	})] });
}
function printText(title, text) {
	const frame = document.createElement("iframe");
	frame.setAttribute("aria-hidden", "true");
	frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
	document.body.appendChild(frame);
	const page = frame.contentDocument;
	const view = frame.contentWindow;
	if (!page || !view) {
		frame.remove();
		return;
	}
	page.title = title;
	const body = page.createElement("pre");
	body.textContent = text;
	body.style.cssText = "font:11pt/1.55 Arial,sans-serif;white-space:pre-wrap;margin:14mm";
	page.body.appendChild(body);
	view.focus();
	view.print();
	setTimeout(() => frame.remove(), 6e4);
}
function ConsentDialog({ batch, record, onClose }) {
	const [consents, setConsents] = (0, import_react.useState)(String(record.consents));
	const [noticeSent, setNoticeSent] = (0, import_react.useState)(record.noticeSent);
	const form = consentFormText(centre.name, centre.city, batch);
	const count = Number(consents);
	const valid = consents.trim() !== "" && Number.isInteger(count) && count >= 0 && count <= record.students;
	async function copyForm() {
		try {
			await navigator.clipboard.writeText(form);
			recordAudit("Parent notice generated", `${batch.name}: copied`);
			toast.success("Consent form copied");
		} catch {
			toast.error("Could not copy. Select the text and copy it by hand.");
		}
	}
	function printForm() {
		recordAudit("Parent notice generated", `${batch.name}: printed`);
		printText(`Consent form - ${batch.name}`, form);
	}
	function save() {
		if (!valid) return;
		logConsent(batch.id, batch.name, count, noticeSent, record.students);
		toast.success("Consent logged", { description: `${batch.name}: ${count} / ${record.students} students` });
		onClose();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90dvh] gap-0 overflow-y-auto p-0 sm:max-w-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "border-b px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "text-base",
						children: ["Consent: ", batch.name]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-[13px]",
						children: "Counts only. Keep the signed forms in the centre's own files."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 border-b px-4 py-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "consents-collected",
								className: "text-xs",
								children: [
									"Consents collected (of ",
									record.students,
									" students)"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "consents-collected",
								type: "number",
								inputMode: "numeric",
								min: 0,
								max: record.students,
								value: consents,
								onChange: (event) => setConsents(event.target.value),
								"aria-invalid": !valid,
								className: "h-9"
							}),
							!valid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								role: "alert",
								className: "text-xs text-destructive",
								children: [
									"Enter a whole number from 0 to ",
									record.students,
									"."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 sm:justify-start sm:pt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "notice-sent",
							className: "text-xs",
							children: "Parent notice sent"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "notice-sent",
							checked: noticeSent,
							onCheckedChange: setNoticeSent
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-semibold",
							children: "DPDP Parent Consent Form"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => void copyForm(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "size-4",
									strokeWidth: 1.75,
									"aria-hidden": "true"
								}), "Copy"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: printForm,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
									className: "size-4",
									strokeWidth: 1.75,
									"aria-hidden": "true"
								}), "Print"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						tabIndex: 0,
						"data-testid": "consent-form",
						className: "mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-md border bg-secondary/40 px-3 py-2 font-sans text-xs leading-5",
						children: form
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2 border-t px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: onClose,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: save,
						disabled: !valid,
						children: "Save consent"
					})]
				})
			]
		})
	});
}
function ConsentTracker() {
	const { consent } = usePrivacyState();
	const batches = useBatches();
	const [openBatchId, setOpenBatchId] = (0, import_react.useState)(null);
	const rows = batches.map((batch) => {
		return {
			batch,
			record: consent.find((item) => item.batchId === batch.id) ?? {
				batchId: batch.id,
				students: batch.capacity,
				consents: 0,
				noticeSent: false
			}
		};
	});
	const open = rows.find((row) => row.batch.id === openBatchId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
		title: "Parental & student consent by class",
		description: "The camera unlocks for a class once every consent is in",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Batch name" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Consents collected" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "hidden @2xl:table-cell",
				children: "Parent notice sent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Camera permission" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
				className: "text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Action"
				})
			})
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map(({ batch, record }) => {
			const unlocked = cameraUnlocked(record);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: batch.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "whitespace-nowrap tabular-nums",
					children: [
						record.consents,
						" / ",
						record.students,
						" Students"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "hidden @2xl:table-cell",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
						tone: record.noticeSent ? "success" : "warning",
						children: record.noticeSent ? "Sent" : "Not sent"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, {
					tone: unlocked ? "success" : "danger",
					children: unlocked ? "Unlocked" : "Blocked — Pending Consent"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						"aria-label": `Log Consent / Generate Notice for ${batch.name}`,
						onClick: () => setOpenBatchId(batch.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Log Consent", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden @4xl:inline",
							children: " / Generate Notice"
						})] })
					})
				})
			] }, batch.id);
		}) })] }), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsentDialog, {
			batch: open.batch,
			record: open.record,
			onClose: () => setOpenBatchId(null)
		}, open.batch.id)]
	});
}
function PurgeMemoryButton() {
	function purge() {
		const removed = clearLiveSessions();
		recordAudit("Session memory purged", `${removed} session report(s) removed`);
		toast.success("Session memory purged", { description: removed === 0 ? "Nothing was held in memory." : `${removed} recorded session ${removed === 1 ? "report was" : "reports were"} removed.` });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			size: "sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
				className: "size-4 text-destructive",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			}), "Purge Session Memory Now"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "Purge session memory?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: "Every locally saved session report is removed and cannot be brought back. Historical reports stay." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
		onClick: purge,
		children: "Purge now"
	})] })] })] });
}
function ReadinessBanner() {
	const batches = useBatches();
	const { settings, consent } = usePrivacyState();
	const checks = readinessChecks(settings, consent, batches);
	const score = readinessScore(checks);
	const open = checks.filter((check) => !check.met);
	const verified = open.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-x-4 gap-y-3 rounded-md border bg-card px-4 py-3 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(verified ? ShieldCheck : ShieldAlert, {
				className: verified ? "mt-0.5 size-5 text-success" : "mt-0.5 size-5 text-warning",
				strokeWidth: 1.75,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold",
					"data-testid": "readiness-score",
					children: [
						"DPDP Act Readiness Score: ",
						score,
						"%",
						verified ? " Verified" : ""
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[13px] leading-5 text-muted-foreground",
					children: verified ? "Every safeguard is on and consent is complete for every class." : `Still open: ${open.map((check) => check.label).join("; ")}.`
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
				value: score,
				label: "DPDP Act readiness score",
				className: "w-32"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "whitespace-nowrap text-xs tabular-nums text-muted-foreground",
				children: [
					checks.length - open.length,
					" of ",
					checks.length,
					" checks met"
				]
			})]
		})]
	});
}
var safeguards = [
	{
		id: "blur-faces",
		title: "Mandatory Face Blurring on Live Feed",
		setting: "blurFaces",
		detail: (on) => on ? "Every face found on the Live Monitor picture is blurred." : "Faces show unblurred on the Live Monitor whenever Anonymized Mode is off there."
	},
	{
		id: "ram-only",
		title: "Strict Ephemeral RAM Processing",
		tooltip: "Frames processed in volatile memory at 0ms disk retention",
		detail: () => "Each camera frame is read once in memory and thrown away. Nothing is written to disk."
	},
	{
		id: "aggregate-only",
		title: "Disable Per-Student Tracking",
		setting: "aggregateOnly",
		detail: (on) => on ? "Class-only mode: the Live Monitor shows class figures, with no student numbers." : "The Live Monitor shows temporary anonymous numbers (#01, #02) while students are in view."
	},
	{
		id: "teaching-aid",
		title: "Teaching-Aid Mode (Block Disciplinary Exports)",
		tooltip: "Exported Session Reports hold class-level figures only, with no individual IDs",
		detail: () => "Session Report exports never include individual student numbers."
	}
];
function SafeguardControls() {
	const { settings } = usePrivacyState();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
		title: "Privacy safeguard controls",
		description: "Changes apply to the Live Monitor straight away",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
			delayDuration: 150,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: safeguards.map((item) => {
					const on = item.setting ? settings[item.setting] : true;
					const key = item.setting;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: item.id,
								className: "text-sm font-semibold leading-5",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 max-w-2xl text-[13px] leading-5 text-muted-foreground",
								children: item.detail(on)
							})]
						}), key ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: item.id,
							checked: on,
							onCheckedChange: (value) => setPrivacySetting(key, value)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								tabIndex: 0,
								className: "flex items-center gap-2 rounded-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "size-3.5",
										strokeWidth: 1.75,
										"aria-hidden": "true"
									}), "Locked on"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									id: item.id,
									checked: true,
									disabled: true
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
							side: "left",
							className: "max-w-64",
							children: item.tooltip
						})] })]
					}, item.id);
				})
			})
		})
	});
}
function TelemetryBar() {
	const sessions = useLiveSessions();
	const readings = sessions.reduce((total, session) => total + session.attention.length, 0);
	const items = [
		{
			label: "Video Storage",
			value: `${STORAGE_FACTS.videoBytesStored} Bytes`
		},
		{
			label: "Face Embeddings Saved",
			value: String(STORAGE_FACTS.faceEmbeddingsSaved)
		},
		{
			label: "Active Retention Policy",
			value: STORAGE_FACTS.retentionPolicy
		},
		{
			label: "Held in RAM now",
			value: `${sessions.length} session ${sessions.length === 1 ? "report" : "reports"} · ${readings} readings`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Live telemetry inspector",
		className: "rounded-md border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "flex flex-wrap items-center gap-x-6 gap-y-1.5 px-4 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "size-1.5 rounded-full bg-success"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "label-caps",
					children: "Telemetry"
				})]
			}), items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline gap-1.5 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
					className: "text-muted-foreground",
					children: [item.label, ":"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "font-mono font-medium tabular-nums",
					children: item.value
				})]
			}, item.label))]
		})
	});
}
var rules = [
	{
		signal: "Head pose",
		rule: `Focused when the head is within ${ATTENTION_RULES.maxYawDegrees}° left/right and ${ATTENTION_RULES.maxPitchDegrees}° up/down of the camera.`
	},
	{
		signal: "Eye gaze",
		rule: "Looking at board when the eyes point towards the camera, which should sit beside the board."
	},
	{
		signal: "Drowsiness",
		rule: `Eyes closed for more than ${ATTENTION_RULES.drowsyAfterSeconds} seconds, so a blink does not count.`
	},
	{
		signal: "Teaching aid prompt",
		rule: `Shown when class attention stays under ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${ATTENTION_RULES.lowAttentionAfterSeconds} seconds.`
	},
	{
		signal: "Persistent check-in flag",
		rule: `Soft anonymous flag in the timeline when one position stays distracted or drowsy continuously for ${ATTENTION_RULES.studentLowAlertAfterSeconds} seconds (hidden in class-only mode).`
	}
];
var safeguardsPolicy = [
	{
		topic: "Visual cues ≠ cognitive attention",
		detail: "A student looking at the board may still be thinking about something else, and note-takers may look down. Treat scores as classroom pacing feedback, never ground truth."
	},
	{
		topic: "Lighting, angle & occlusion",
		detail: "Dim lighting, strong backlighting, side camera angles, masks, or glasses reduce detection accuracy. Use Angle Calibration and the live lighting check before teaching."
	},
	{
		topic: "Bias & fairness",
		detail: "Face and gaze models can vary across skin tones, glasses, and lighting conditions. Test with diverse seating and lighting before relying on readings in any pilot."
	},
	{
		topic: "Teaching aid, not surveillance",
		detail: "No facial recognition, no identity or attendance matching, and no emotion scoring. Raw video is processed in browser memory only and never uploaded or stored (DPDP Act minimization)."
	}
];
function PrivacyConsentPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Privacy & Consent",
			description: "Control center for classroom privacy safeguards and consent",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditLogButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurgeMemoryButton, {})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadinessBanner, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafeguardControls, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsentTracker, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "How attention is judged",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "divide-y text-sm",
				children: rules.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1 px-4 py-2.5 @xl:grid-cols-[11rem_minmax(0,1fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-medium",
						children: item.signal
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-muted-foreground",
						children: item.rule
					})]
				}, item.signal))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Accuracy, fairness & teaching-aid policy",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "divide-y text-sm",
				children: safeguardsPolicy.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1 px-4 py-2.5 @xl:grid-cols-[13rem_minmax(0,1fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-medium",
						children: item.topic
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-muted-foreground",
						children: item.detail
					})]
				}, item.topic))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelemetryBar, {})
		})
	] });
}
//#endregion
export { PrivacyConsentPage as component };
