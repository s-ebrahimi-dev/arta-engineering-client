import { Link, Links, Meta, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, useParams } from "react-router";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@react-router/dev/dist/config/defaults/entry.server.web.tsx
var entry_server_web_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
async function handleRequest(request, responseStatusCode, responseHeaders, routerContext, _loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	let shellRendered = false;
	let userAgent = request.headers.get("user-agent");
	const body = await renderToReadableStream(/* @__PURE__ */ jsx(ServerRouter, {
		context: routerContext,
		url: request.url
	}), {
		signal: AbortSignal.timeout(6e3),
		onError(error) {
			responseStatusCode = 500;
			if (shellRendered) console.error(error);
		}
	});
	shellRendered = true;
	if (userAgent && isbot(userAgent) || routerContext.isSpaMode) await body.allReady;
	responseHeaders.set("Content-Type", "text/html");
	return new Response(body, {
		headers: responseHeaders,
		status: responseStatusCode
	});
}
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	Layout: () => Layout,
	default: () => root_default
});
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "UTF-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsx(Outlet, {});
});
// src/routes/root-redirect.tsx
var root_redirect_exports = /* @__PURE__ */ __exportAll({ default: () => root_redirect_default });
var root_redirect_default = UNSAFE_withComponentProps(function RootRedirect() {
	return /* @__PURE__ */ jsx(Navigate, {
		to: "/en",
		replace: true
	});
});
// src/routes/locale-layout.tsx
var locale_layout_exports = /* @__PURE__ */ __exportAll({ default: () => locale_layout_default });
var locale_layout_default = UNSAFE_withComponentProps(function LocaleLayout() {
	const { locale } = useParams();
	if (locale !== "fa" && locale !== "en") return /* @__PURE__ */ jsx(Navigate, {
		to: "/en",
		replace: true
	});
	return /* @__PURE__ */ jsx("div", {
		lang: locale,
		dir: locale === "fa" ? "rtl" : "ltr",
		className: "min-h-screen",
		children: /* @__PURE__ */ jsx(Outlet, {})
	});
});
// src/pages/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
var home_default = UNSAFE_withComponentProps(function HomePage() {
	const { locale } = useParams();
	const isPersian = locale === "fa";
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center bg-brand-off-white px-6 text-center",
		children: /* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-semibold tracking-widest text-brand-copper",
				children: "ARTA ENGINEERING"
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "mt-5 text-4xl font-bold text-brand-navy",
				children: isPersian ? "راهکارهای مهندسی برای صنایع" : "Engineering Solutions for Industry"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-4 text-brand-graphite",
				children: isPersian ? "مهندسی برای تداوم و اطمینان در عملیات صنعتی." : "Engineering Reliable Operations"
			})
		] })
	});
});
// src/pages/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({ default: () => about_default });
var about_default = UNSAFE_withComponentProps(function AboutPage() {
	const { locale } = useParams();
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("h1", {
			className: "text-4xl font-bold text-brand-navy",
			children: locale === "fa" ? "درباره ما" : "About Us"
		})
	});
});
// src/pages/not-found.tsx
var not_found_exports = /* @__PURE__ */ __exportAll({ default: () => not_found_default });
var not_found_default = UNSAFE_withComponentProps(function NotFoundPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-4",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-5xl font-bold text-brand-navy",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: "Page Not Found"
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/en",
				className: "text-brand-blue underline",
				children: "Back to Home"
			})
		]
	});
});
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-DlbVVRSL.js",
		"imports": ["/assets/jsx-runtime-DaBivKxL.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-DwwSvVjv.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js", "/assets/lib-DuzK9SLP.js"],
			"css": ["/assets/root-DE4zF683.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/root-redirect": {
			"id": "routes/root-redirect",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-redirect-C4xUGc9M.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/locale-layout": {
			"id": "routes/locale-layout",
			"parentId": "root",
			"path": ":locale",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/locale-layout-Cn5wfRzB.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/home": {
			"id": "pages/home",
			"parentId": "routes/locale-layout",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-BtGqW43F.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/about": {
			"id": "pages/about",
			"parentId": "routes/locale-layout",
			"path": "about",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/about-DBbXdQQu.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/not-found": {
			"id": "pages/not-found",
			"parentId": "root",
			"path": "*",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/not-found-IDD75GB3.js",
			"imports": ["/assets/jsx-runtime-DaBivKxL.js", "/assets/lib-DuzK9SLP.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-7059c391.js",
	"version": "7059c391",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_customRouteDiscovery": false,
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = false;
var unstable_apiOnly = false;
var unstable_apiServerOrigin = void 0;
var isSpaMode = false;
var prerender = [
	"/fa",
	"/en",
	"/fa/about",
	"/en/about"
];
var routeDiscovery = { "mode": "initial" };
var publicPath = "/";
var entry = { module: entry_server_web_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/root-redirect": {
		id: "routes/root-redirect",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: root_redirect_exports
	},
	"routes/locale-layout": {
		id: "routes/locale-layout",
		parentId: "root",
		path: ":locale",
		index: void 0,
		caseSensitive: void 0,
		module: locale_layout_exports
	},
	"pages/home": {
		id: "pages/home",
		parentId: "routes/locale-layout",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"pages/about": {
		id: "pages/about",
		parentId: "routes/locale-layout",
		path: "about",
		index: void 0,
		caseSensitive: void 0,
		module: about_exports
	},
	"pages/not-found": {
		id: "pages/not-found",
		parentId: "root",
		path: "*",
		index: void 0,
		caseSensitive: void 0,
		module: not_found_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr, unstable_apiOnly, unstable_apiServerOrigin };
