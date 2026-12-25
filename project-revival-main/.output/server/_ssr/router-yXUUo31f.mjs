import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { T as redirect } from "../_libs/@tanstack/react-router~server-DsSHMNMl~router-yXUUo31f~session-history-B5RCFqI7~dashb~m3df3iza+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-history-B5RCFqI7~dashboard-BW5LYZMX~_o~mygst9la+[...].mjs";
import { n as HeadContent, r as createRouter, t as Scripts } from "../_libs/@tanstack/react-router~router-yXUUo31f+[...].mjs";
import { n as createFileRoute, r as createRootRouteWithContext, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-yXUUo31f~session-reports-CtY_aNBF~my-classes-BzejbkIZ~a~ctkg67mz+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~server-DsSHMNMl~router-yXUUo31f~_owner-C0iF-tmr+[...].mjs";
import { t as useRouter } from "../_libs/tanstack__react-router3.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as pageHead } from "./page-head-q7awX6TO.mjs";
import { t as Route$8 } from "./alerts-DDA4XM9G.mjs";
import { t as Route$9 } from "./attention-analytics-C4XDkW1P.mjs";
import { n as startWorkspaceSync } from "./workspace-sync-DiWMhEsk.mjs";
import { t as Route$10 } from "./live-monitor-ByTraG-P.mjs";
import { t as Route$11 } from "./my-classes-CsArCz_k.mjs";
import { t as Route$12 } from "./session-reports-DASCCO-M.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-yXUUo31f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CAyoDGTn.css";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "EduTrack AI — Classroom Attention Monitor" },
			{
				name: "description",
				content: "See how attentive a class is during a lecture, with anonymous on-device camera analysis and session reports."
			},
			{
				property: "og:title",
				content: "EduTrack AI — Classroom Attention Monitor"
			},
			{
				property: "og:description",
				content: "See how attentive a class is during a lecture, with anonymous on-device camera analysis and session reports."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	(0, import_react.useEffect)(() => {
		startWorkspaceSync();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })]
	});
}
var Route$6 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({ to: "/login" });
} });
var $$splitComponentImporter$4 = () => import("../_owner-C0iF-tmr.mjs");
var Route$5 = createFileRoute("/_owner")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./login-DXpLn8Nn.mjs");
var Route$4 = createFileRoute("/login")({
	head: () => pageHead("Sign In", "Sign in or create your EduTrack AI account."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var Route$3 = createFileRoute("/_owner/active-classes")({ beforeLoad: () => {
	throw redirect({ to: "/my-classes" });
} });
var $$splitComponentImporter$2 = () => import("./dashboard-BW5LYZMX.mjs");
var Route$2 = createFileRoute("/_owner/dashboard")({
	head: () => pageHead("Dashboard", "Daily overview of classes, active monitoring sessions, alerts, and recent session summaries."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./privacy-consent-D6dkQL09.mjs");
var Route$1 = createFileRoute("/_owner/privacy-consent")({
	head: () => pageHead("Privacy & Consent", "Control the classroom attention monitor's privacy safeguards, track consent per class and download the audit log."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./session-history-B5RCFqI7.mjs");
var Route = createFileRoute("/_owner/session-history")({
	head: () => pageHead("Session History", "Browse all completed classroom monitoring sessions and open their reports."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$6.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$7
});
var OwnerRoute = Route$5.update({
	id: "/_owner",
	getParentRoute: () => Route$7
});
var LoginRoute = Route$4.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$7
});
var OwnerRouteChildren = {
	OwnerActiveClassesRoute: Route$3.update({
		id: "/active-classes",
		path: "/active-classes",
		getParentRoute: () => OwnerRoute
	}),
	OwnerAlertsRoute: Route$8.update({
		id: "/alerts",
		path: "/alerts",
		getParentRoute: () => OwnerRoute
	}),
	OwnerAttentionAnalyticsRoute: Route$9.update({
		id: "/attention-analytics",
		path: "/attention-analytics",
		getParentRoute: () => OwnerRoute
	}),
	OwnerDashboardRoute: Route$2.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => OwnerRoute
	}),
	OwnerLiveMonitorRoute: Route$10.update({
		id: "/live-monitor",
		path: "/live-monitor",
		getParentRoute: () => OwnerRoute
	}),
	OwnerMyClassesRoute: Route$11.update({
		id: "/my-classes",
		path: "/my-classes",
		getParentRoute: () => OwnerRoute
	}),
	OwnerPrivacyConsentRoute: Route$1.update({
		id: "/privacy-consent",
		path: "/privacy-consent",
		getParentRoute: () => OwnerRoute
	}),
	OwnerSessionHistoryRoute: Route.update({
		id: "/session-history",
		path: "/session-history",
		getParentRoute: () => OwnerRoute
	}),
	OwnerSessionReportsRoute: Route$12.update({
		id: "/session-reports",
		path: "/session-reports",
		getParentRoute: () => OwnerRoute
	})
};
var rootRouteChildren = {
	IndexRoute,
	OwnerRoute: OwnerRoute._addFileChildren(OwnerRouteChildren),
	LoginRoute
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
