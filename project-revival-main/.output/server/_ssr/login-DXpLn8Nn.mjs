import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { A as signInWithGoogle, M as signUpWithEmail, O as sendPasswordReset, P as useAuthState, k as signInWithEmail } from "./auth-store-CxhCiUOT.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as cn, t as Button } from "./button-LOhwUeZ5.mjs";
import { t as Input } from "./input-iJSVqciW.mjs";
import { t as Logo } from "./Logo-CqM6Gvze.mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router5.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as ChartLine } from "../_libs/lucide-react6.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react13.mjs";
import { t as ScanFace } from "../_libs/lucide-react15.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react16.mjs";
import { t as Label } from "./label-BdthmlUV.mjs";
import { i as TabsTrigger$1, n as TabsContent$1, r as TabsList$1, t as Tabs$1 } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DXpLn8Nn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Tabs = Tabs$1;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList$1, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = TabsList$1.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger$1, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = TabsTrigger$1.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent$1, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = TabsContent$1.displayName;
var highlights = [
	{
		icon: ScanFace,
		text: "Real on-device classroom camera & angle analysis"
	},
	{
		icon: ChartLine,
		text: "Synced session reports with dips, peaks & PDF export"
	},
	{
		icon: ShieldCheck,
		text: "Consent-first privacy with DPDP safeguard controls"
	}
];
function GoogleIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "size-4",
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
			})
		]
	});
}
function LoginPage() {
	const navigate = useNavigate();
	const { user, authReady } = useAuthState();
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [resetEmail, setResetEmail] = (0, import_react.useState)("");
	const [showReset, setShowReset] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (authReady && user) navigate({
			to: "/dashboard",
			replace: true
		});
	}, [
		authReady,
		user,
		navigate
	]);
	async function handleGoogle() {
		setError(null);
		setBusy("google");
		try {
			await signInWithGoogle();
			navigate({
				to: "/dashboard",
				replace: true
			});
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Google sign-in failed.");
		} finally {
			setBusy(null);
		}
	}
	async function handleSignIn(event) {
		event.preventDefault();
		setError(null);
		setBusy("email");
		const form = new FormData(event.currentTarget);
		const email = String(form.get("email") ?? "").trim();
		const password = String(form.get("password") ?? "");
		try {
			await signInWithEmail(email, password);
			navigate({
				to: "/dashboard",
				replace: true
			});
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Unable to sign in.");
		} finally {
			setBusy(null);
		}
	}
	async function handleSignUp(event) {
		event.preventDefault();
		setError(null);
		const form = new FormData(event.currentTarget);
		const name = String(form.get("name") ?? "").trim();
		const centre = String(form.get("centre") ?? "").trim();
		const email = String(form.get("email") ?? "").trim();
		const password = String(form.get("password") ?? "");
		const confirmPassword = String(form.get("confirmPassword") ?? "");
		if (password.length < 6) {
			setError("Password must be at least 6 characters long.");
			return;
		}
		if (password !== confirmPassword) {
			setError("Passwords do not match.");
			return;
		}
		setBusy("email");
		try {
			await signUpWithEmail(name, centre, email, password);
			toast.success("Account created", { description: "We sent a verification link to your email to enable cloud database sync." });
			navigate({
				to: "/active-classes",
				replace: true
			});
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Could not create account.");
		} finally {
			setBusy(null);
		}
	}
	async function handlePasswordReset(event) {
		event.preventDefault();
		setError(null);
		setBusy("reset");
		try {
			await sendPasswordReset(resetEmail);
			toast.success("Reset link sent", { description: `Check ${resetEmail.trim()} for instructions to reset your password.` });
			setShowReset(false);
		} catch (reason) {
			setError(reason instanceof Error ? reason.message : "Could not send reset email.");
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-screen lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "hidden flex-col justify-between bg-sidebar p-12 text-sidebar-foreground lg:flex",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "text-sidebar-accent-foreground" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "label-caps [--label-color:var(--highlight)]",
						children: "EduTrack AI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 max-w-md text-3xl font-semibold leading-tight text-sidebar-accent-foreground",
						children: "Classroom attention insight, backed by real privacy controls."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 grid max-w-md divide-y divide-sidebar-border border-y border-sidebar-border text-sm",
						children: highlights.map(({ icon: Icon, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 shrink-0 text-highlight" }), text]
						}, text))
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs opacity-70",
					children: "AI feedback is an instructional aid, never a disciplinary score. Camera frames stay in browser memory only."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex items-center justify-center px-4 py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-lg border bg-card p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "lg:hidden" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 lg:mt-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-semibold tracking-tight",
							children: showReset ? "Reset your password" : mode === "signin" ? "Sign in to EduTrack AI" : "Create your account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: showReset ? "Enter your email address and we will send a password reset link." : mode === "signin" ? "Access your classes, live monitor, and synced session reports." : "Set up your coaching centre workspace in seconds."
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive",
						children: error
					}),
					showReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handlePasswordReset(e),
						className: "mt-5 grid gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "reset-email",
									children: "Email address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "reset-email",
									type: "email",
									required: true,
									value: resetEmail,
									onChange: (e) => setResetEmail(e.target.value),
									placeholder: "you@example.com"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: busy !== null,
								children: [busy === "reset" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Send reset link"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => {
									setShowReset(false);
									setError(null);
								},
								children: "Back to sign in"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "lg",
							className: "mt-5 w-full gap-2",
							disabled: busy !== null,
							onClick: () => void handleGoogle(),
							children: [busy === "google" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), "Continue with Google"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-5 flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs uppercase tracking-wider text-muted-foreground",
									children: "or"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
							value: mode,
							onValueChange: (value) => {
								setMode(value === "signup" ? "signup" : "signin");
								setError(null);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
									className: "grid w-full grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "signin",
										children: "Sign in"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
										value: "signup",
										children: "Create account"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "signin",
									className: "mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSignIn(e),
										className: "grid gap-3.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "signin-email",
													children: "Email"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "signin-email",
													name: "email",
													type: "email",
													autoComplete: "email",
													required: true,
													placeholder: "you@example.com"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "signin-password",
														children: "Password"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														className: "text-xs font-medium text-brand hover:underline",
														onClick: () => {
															setShowReset(true);
															setError(null);
														},
														children: "Forgot password?"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "signin-password",
													name: "password",
													type: "password",
													autoComplete: "current-password",
													required: true,
													placeholder: "Enter your password"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "submit",
												size: "lg",
												className: "mt-1",
												disabled: busy !== null,
												children: [busy === "email" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Sign in"]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
									value: "signup",
									className: "mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSignUp(e),
										className: "grid gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "signup-name",
													children: "Full name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "signup-name",
													name: "name",
													autoComplete: "name",
													required: true,
													placeholder: "Meera Joshi"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "signup-centre",
													children: "Coaching centre / school name"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "signup-centre",
													name: "centre",
													required: true,
													placeholder: "Saraswati Coaching Classes"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "signup-email",
													children: "Email"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "signup-email",
													name: "email",
													type: "email",
													autoComplete: "email",
													required: true,
													placeholder: "you@example.com"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-1.5 sm:grid-cols-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "signup-password",
														children: "Password"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "signup-password",
														name: "password",
														type: "password",
														autoComplete: "new-password",
														minLength: 6,
														required: true,
														placeholder: "Min 6 chars"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "signup-confirm",
														children: "Confirm password"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: "signup-confirm",
														name: "confirmPassword",
														type: "password",
														autoComplete: "new-password",
														minLength: 6,
														required: true,
														placeholder: "Repeat password"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "submit",
												size: "lg",
												className: "mt-1",
												disabled: busy !== null,
												children: [busy === "email" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Create account"]
											})
										]
									})
								})
							]
						})
					] })
				]
			})
		})]
	});
}
//#endregion
export { LoginPage as component };
