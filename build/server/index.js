import { Link, Links, Meta, NavLink, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withHydrateFallbackProps, useLocation, useNavigate, useParams } from "react-router";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ClipboardCheck, Menu, PackageSearch, Settings2, X } from "lucide-react";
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
// src/i18n/config.ts
i18n.use(initReactI18next).init({
	resources: {
		en: { common: {
			brand: {
				"name": "ARTA ENGINEERING",
				"tagline": "Engineering Reliable Operations"
			},
			home: {
				"eyebrow": "INDUSTRIAL ENGINEERING & EQUIPMENT SUPPLY",
				"title": "Engineering Supply & Solutions for Critical Industries",
				"description": "Providing industrial equipment, engineering support, and reliable procurement solutions for complex industrial operations.",
				"exploreCapabilities": "Explore Our Capabilities",
				"capabilitiesLabel": "Engineering Capabilities",
				"highlights": {
					"engineeringSupport": "Engineering Support",
					"technicalEvaluation": "Technical Evaluation",
					"equipmentSourcing": "Equipment Sourcing"
				}
			},
			companyIntroduction: {
				"eyebrow": "ABOUT ARTA ENGINEERING",
				"title": "Engineering Beyond Equipment Supply",
				"description": "Industrial operations require more than access to equipment. They need informed selection, technical evaluation, and dependable coordination throughout the procurement process.",
				"supportingText": "Arta Engineering brings equipment supply and engineering support together to help organizations identify solutions aligned with their operational requirements.",
				"cta": "Learn More About Us",
				"imageAlt": "Industrial engineer reviewing mechanical equipment at an industrial facility"
			},
			about: { "title": "About Us" },
			language: {
				"label": "Change language",
				"english": "English",
				"persian": "فارسی",
				"switchToEnglish": "Switch language to English",
				"switchToPersian": "Switch language to Persian"
			},
			navigation: {
				"primary": "Main Navigation",
				"about": "About",
				"services": "Services",
				"industries": "Industries",
				"products": "Products",
				"projects": "Projects",
				"contact": "Contact",
				"requestQuote": "Request a Quote",
				"openMenu": "Open navigation menu",
				"closeMenu": "Close navigation menu"
			},
			servicesList: {
				"equipmentSupply": "Industrial Equipment Supply",
				"instrumentation": "Instrumentation & Control",
				"engineering": "Engineering Solutions",
				"procurement": "Procurement Services",
				"projectSupport": "Industrial Project Support"
			},
			footer: {
				"description": "Industrial equipment supply, engineering support, and procurement solutions for critical industries.",
				"quickLinks": "Quick Links",
				"services": "Our Services",
				"contact": "Contact Information",
				"email": "Email",
				"phone": "Phone",
				"social": "Social Media",
				"demoNotice": "Illustrative contact details for this concept project.",
				"copyright": "© {{year}} Arta Engineering. All rights reserved."
			},
			placeholder: { "description": "This section is currently under development. Please check back later." },
			notFound: {
				"title": "Page Not Found",
				"description": "The page you are looking for does not exist.",
				"home": "Back to Home"
			}
		} },
		fa: { common: {
			brand: {
				"name": "ARTA ENGINEERING",
				"tagline": "مهندسی برای تداوم و اطمینان در عملیات صنعتی"
			},
			home: {
				"eyebrow": "مهندسی صنعتی و تأمین تجهیزات تخصصی",
				"title": "تأمین تجهیزات و راهکارهای مهندسی برای صنایع زیرساختی",
				"description": "ارائه تجهیزات صنعتی، پشتیبانی مهندسی و راهکارهای تأمین تخصصی برای نیازهای پیچیده صنایع.",
				"exploreCapabilities": "آشنایی با توانمندی‌های ما",
				"capabilitiesLabel": "توانمندی‌های مهندسی",
				"highlights": {
					"engineeringSupport": "پشتیبانی مهندسی",
					"technicalEvaluation": "ارزیابی فنی",
					"equipmentSourcing": "تأمین تجهیزات"
				}
			},
			companyIntroduction: {
				"eyebrow": "درباره آرتا انجینیرینگ",
				"title": "فراتر از تأمین تجهیزات، با رویکرد مهندسی",
				"description": "عملیات صنعتی تنها به دسترسی به تجهیزات نیاز ندارد؛ انتخاب آگاهانه، ارزیابی فنی و هماهنگی قابل اتکا در فرآیند تأمین نیز اهمیت دارد.",
				"supportingText": "آرتا انجینیرینگ با پیوند دادن تأمین تجهیزات و پشتیبانی مهندسی، به سازمان‌ها کمک می‌کند راهکارهایی متناسب با نیازهای عملیاتی خود انتخاب کنند.",
				"cta": "آشنایی بیشتر با ما",
				"imageAlt": "مهندس صنعتی در حال بررسی تجهیزات مکانیکی در یک محیط صنعتی"
			},
			about: { "title": "درباره ما" },
			language: {
				"label": "تغییر زبان",
				"english": "English",
				"persian": "فارسی",
				"switchToEnglish": "تغییر زبان به انگلیسی",
				"switchToPersian": "تغییر زبان به فارسی"
			},
			navigation: {
				"primary": "منوی اصلی",
				"about": "درباره ما",
				"services": "خدمات",
				"industries": "صنایع",
				"products": "محصولات",
				"projects": "پروژه‌ها",
				"contact": "تماس با ما",
				"requestQuote": "درخواست استعلام",
				"openMenu": "باز کردن منوی اصلی",
				"closeMenu": "بستن منوی اصلی"
			},
			servicesList: {
				"equipmentSupply": "تأمین تجهیزات صنعتی",
				"instrumentation": "ابزار دقیق و کنترل",
				"engineering": "راهکارهای مهندسی",
				"procurement": "خدمات تأمین و تدارکات",
				"projectSupport": "پشتیبانی پروژه‌های صنعتی"
			},
			footer: {
				"description": "تأمین تجهیزات صنعتی، پشتیبانی مهندسی و راهکارهای تدارکاتی برای صنایع زیرساختی.",
				"quickLinks": "دسترسی سریع",
				"services": "خدمات ما",
				"contact": "اطلاعات تماس",
				"email": "ایمیل",
				"phone": "تلفن",
				"social": "شبکه‌های اجتماعی",
				"demoNotice": "اطلاعات تماس نمایشی برای این پروژه مفهومی است.",
				"copyright": "© {{year}} Arta Engineering. تمامی حقوق محفوظ است."
			},
			placeholder: { "description": "این بخش در حال توسعه است. لطفاً در آینده دوباره مراجعه کنید." },
			notFound: {
				"title": "صفحه موردنظر پیدا نشد",
				"description": "صفحه‌ای که به دنبال آن هستید وجود ندارد.",
				"home": "بازگشت به صفحه اصلی"
			}
		} }
	},
	lng: "fa",
	fallbackLng: "en",
	supportedLngs: ["en", "fa"],
	defaultNS: "common",
	ns: ["common"],
	interpolation: { escapeValue: false }
});
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	HydrateFallback: () => HydrateFallback,
	Layout: () => Layout,
	default: () => root_default
});
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "fa",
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
var HydrateFallback = UNSAFE_withHydrateFallbackProps(function HydrateFallback() {
	return /* @__PURE__ */ jsx("main", {
		lang: "fa",
		dir: "rtl",
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("p", {
			className: "text-brand-graphite",
			children: "در حال بارگذاری Arta Engineering..."
		})
	});
});
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsx(Outlet, {});
});
// src/routes/root-redirect.tsx
var root_redirect_exports = /* @__PURE__ */ __exportAll({ default: () => root_redirect_default });
var root_redirect_default = UNSAFE_withComponentProps(function RootRedirect() {
	const navigate = useNavigate();
	useEffect(() => {
		navigate("/fa", { replace: true });
	}, [navigate]);
	return /* @__PURE__ */ jsx("main", {
		lang: "fa",
		dir: "rtl",
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("p", {
			className: "text-brand-graphite",
			children: "در حال انتقال به نسخه فارسی..."
		})
	});
});
// src/components/layout/LanguageSwitcher.tsx
function LanguageSwitcher() {
	const { locale } = useParams();
	const { pathname, search, hash } = useLocation();
	const currentLocale = locale === "fa" ? "fa" : "en";
	const targetLocale = currentLocale === "fa" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const localePattern = /^\/(fa|en)(?=\/|$)/;
	const targetPath = localePattern.test(pathname) ? pathname.replace(localePattern, `/${targetLocale}`) : `/${targetLocale}`;
	const label = targetLocale === "en" ? t("language.english") : t("language.persian");
	const ariaLabel = targetLocale === "en" ? t("language.switchToEnglish") : t("language.switchToPersian");
	return /* @__PURE__ */ jsx(Link, {
		to: {
			pathname: targetPath,
			search,
			hash
		},
		lang: targetLocale,
		dir: targetLocale === "fa" ? "rtl" : "ltr",
		"aria-label": ariaLabel,
		title: ariaLabel,
		className: "\r\n        inline-flex\r\n        min-h-10\r\n        items-center\r\n        justify-center\r\n        rounded-lg\r\n        border\r\n        border-brand-light-gray\r\n        px-4\r\n        py-2\r\n        text-sm\r\n        font-semibold\r\n        text-brand-navy\r\n        transition-colors\r\n        hover:border-brand-copper\r\n        hover:text-brand-copper\r\n        focus-visible:outline-2\r\n        focus-visible:outline-offset-2\r\n        focus-visible:outline-brand-copper\r\n      ",
		children: label
	});
}
// src/components/layout/navigation.ts
var mainNavigation = [
	{
		path: "about",
		labelKey: "navigation.about"
	},
	{
		path: "services",
		labelKey: "navigation.services"
	},
	{
		path: "industries",
		labelKey: "navigation.industries"
	},
	{
		path: "products",
		labelKey: "navigation.products"
	},
	{
		path: "projects",
		labelKey: "navigation.projects"
	},
	{
		path: "contact",
		labelKey: "navigation.contact"
	}
];
// src/components/layout/Header.tsx
function Header() {
	const { locale } = useParams();
	const { pathname } = useLocation();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [pathname]);
	const navigationLinks = (isMobile = false) => mainNavigation.map((item) => /* @__PURE__ */ jsx(NavLink, {
		to: `/${currentLocale}/${item.path}`,
		onClick: () => setIsMobileMenuOpen(false),
		className: ({ isActive }) => [
			"block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
			isActive ? "text-brand-copper" : "text-brand-graphite hover:text-brand-copper",
			isMobile ? "w-full" : ""
		].join(" "),
		children: t(item.labelKey)
	}, item.path));
	return /* @__PURE__ */ jsxs("header", {
		className: "absolute top-0 z-50 w-full border-b border-brand-light-gray bg-brand-off-white/95 backdrop-blur",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: `/${currentLocale}`,
					"aria-label": t("brand.name"),
					className: "shrink-0",
					children: [/* @__PURE__ */ jsx("span", {
						className: "block text-lg font-bold tracking-wider text-brand-navy",
						children: t("brand.name")
					}), /* @__PURE__ */ jsx("span", {
						className: "mt-1 hidden text-xs text-brand-graphite sm:block",
						children: t("brand.tagline")
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden items-center gap-3 xl:flex",
					children: [
						/* @__PURE__ */ jsx("nav", {
							"aria-label": t("navigation.primary"),
							className: "flex items-center gap-1",
							children: navigationLinks()
						}),
						/* @__PURE__ */ jsx(LanguageSwitcher, {}),
						/* @__PURE__ */ jsx(Link, {
							to: `/${currentLocale}/request-quote`,
							className: "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-brand-copper px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper",
							children: t("navigation.requestQuote")
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 xl:hidden",
					children: [/* @__PURE__ */ jsx(LanguageSwitcher, {}), /* @__PURE__ */ jsx("button", {
						type: "button",
						"aria-label": isMobileMenuOpen ? t("navigation.closeMenu") : t("navigation.openMenu"),
						"aria-expanded": isMobileMenuOpen,
						"aria-controls": "mobile-navigation",
						onClick: () => setIsMobileMenuOpen((previous) => !previous),
						className: "inline-flex size-10 items-center justify-center rounded-lg border border-brand-light-gray text-brand-navy transition-colors hover:border-brand-copper hover:text-brand-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper",
						children: isMobileMenuOpen ? /* @__PURE__ */ jsx(X, {
							size: 22,
							"aria-hidden": "true"
						}) : /* @__PURE__ */ jsx(Menu, {
							size: 22,
							"aria-hidden": "true"
						})
					})]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			id: "mobile-navigation",
			className: isMobileMenuOpen ? "border-t border-brand-light-gray bg-brand-off-white xl:hidden" : "hidden",
			children: /* @__PURE__ */ jsxs("nav", {
				"aria-label": t("navigation.primary"),
				className: "mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6",
				children: [navigationLinks(true), /* @__PURE__ */ jsx(Link, {
					to: `/${currentLocale}/request-quote`,
					onClick: () => setIsMobileMenuOpen(false),
					className: "mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-copper px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-navy",
					children: t("navigation.requestQuote")
				})]
			})
		})]
	});
}
// src/components/layout/Footer.tsx
var serviceKeys = [
	"equipmentSupply",
	"instrumentation",
	"engineering",
	"procurement",
	"projectSupport"
];
function Footer() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ jsxs("footer", {
		className: "bg-brand-navy text-brand-off-white",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}`,
						className: "inline-block text-xl font-bold tracking-wider text-white",
						children: t("brand.name")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-5 text-sm leading-7 text-slate-300",
						children: t("footer.description")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-sm font-medium text-brand-copper",
						children: t("brand.tagline")
					})
				] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.quickLinks")
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-3",
					children: mainNavigation.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}/${item.path}`,
						className: "text-sm text-slate-300 transition-colors hover:text-brand-copper",
						children: t(item.labelKey)
					}) }, item.path))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.services")
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-3",
					children: serviceKeys.map((key) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}/services`,
						className: "text-sm text-slate-300 transition-colors hover:text-brand-copper",
						children: t(`servicesList.${key}`)
					}) }, key))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.contact")
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-4 text-sm",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "mb-1 font-medium text-brand-copper",
							children: t("footer.email")
						}), /* @__PURE__ */ jsx("a", {
							href: "mailto:info@arta-engineering.example",
							dir: "ltr",
							className: "text-slate-300 transition-colors hover:text-white",
							children: "info@arta-engineering.example"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "mb-1 font-medium text-brand-copper",
							children: t("footer.phone")
						}), /* @__PURE__ */ jsx("a", {
							href: "tel:+982100000000",
							dir: "ltr",
							className: "text-slate-300 transition-colors hover:text-white",
							children: "+98 21 0000 0000"
						})] }),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs leading-6 text-slate-400",
							children: t("footer.demoNotice")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-3 border-t border-slate-600 pt-4",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-400",
								children: "LinkedIn"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-400",
								children: "Instagram"
							})]
						})
					]
				})] })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "border-t border-slate-600",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-6 py-5",
				children: /* @__PURE__ */ jsx("p", {
					dir: "auto",
					className: "text-center text-xs text-slate-400",
					children: t("footer.copyright", { year: currentYear })
				})
			})
		})]
	});
}
// src/routes/locale-layout.tsx
var locale_layout_exports = /* @__PURE__ */ __exportAll({ default: () => locale_layout_default });
var locale_layout_default = UNSAFE_withComponentProps(function LocaleLayout() {
	const { locale } = useParams();
	if (locale !== "fa" && locale !== "en") return /* @__PURE__ */ jsx(Navigate, {
		to: "/fa",
		replace: true
	});
	return /* @__PURE__ */ jsxs("div", {
		lang: locale,
		dir: locale === "fa" ? "rtl" : "ltr",
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx("div", {
				className: "flex-1",
				children: /* @__PURE__ */ jsx(Outlet, {})
			}),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
});
// src/components/home/HeroSection.tsx
var capabilityItems = [
	{
		key: "home.highlights.engineeringSupport",
		Icon: Settings2
	},
	{
		key: "home.highlights.technicalEvaluation",
		Icon: ClipboardCheck
	},
	{
		key: "home.highlights.equipmentSourcing",
		Icon: PackageSearch
	}
];
function HeroSection() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "home-hero-title",
		className: "\r\n        relative isolate flex\r\n        min-h-[560px] items-center\r\n        overflow-hidden\r\n        bg-brand-navy text-white\r\n        sm:min-h-[640px]\r\n        lg:min-h-[680px]\r\n      ",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: "/images/hero-industrial.png",
				alt: "",
				"aria-hidden": "true",
				fetchPriority: "high",
				decoding: "async",
				className: "\r\n          absolute inset-0 z-0\r\n          h-full w-full\r\n          object-cover object-center\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute inset-0 z-10\r\n          bg-brand-navy/60\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-20\r\n          mx-auto w-full max-w-7xl\r\n          px-6 py-20\r\n          sm:px-8\r\n          lg:py-28\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("home.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "home-hero-title",
							className: `
              mt-7 max-w-4xl
              text-4xl font-bold leading-[1.5]
              text-white
              sm:text-5xl sm:leading-[1.35]
              lg:text-6xl lg:leading-[1.25]
              ${currentLocale === "en" ? "tracking-tight" : "tracking-normal"}
            `,
							children: t("home.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-7 max-w-2xl\r\n              text-base leading-8\r\n              text-slate-200\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("home.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n              mt-10 flex flex-col\r\n              items-stretch gap-4\r\n              sm:flex-row sm:items-center\r\n            ",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/services`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold text-white\r\n                transition-colors duration-300\r\n                hover:bg-white hover:text-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("home.exploreCapabilities") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                border border-white/50\r\n                px-7 py-3\r\n                text-sm font-semibold text-white\r\n                transition-colors duration-300\r\n                hover:border-brand-copper\r\n                hover:bg-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("navigation.requestQuote") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-10 border-t border-white/20 pt-6",
							children: [/* @__PURE__ */ jsx("p", {
								className: "\r\n                mb-5 text-xs font-semibold\r\n                tracking-wider text-slate-300\r\n              ",
								children: t("home.capabilitiesLabel")
							}), /* @__PURE__ */ jsx("ul", {
								className: "\r\n                flex flex-wrap items-center\r\n                gap-x-8 gap-y-5\r\n              ",
								children: capabilityItems.map(({ key, Icon }) => /* @__PURE__ */ jsxs("li", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx(Icon, {
										size: 19,
										strokeWidth: 1.7,
										"aria-hidden": "true",
										className: "shrink-0 text-brand-copper"
									}), /* @__PURE__ */ jsx("span", {
										className: "\r\n                      text-sm font-medium\r\n                      text-slate-200\r\n                    ",
										children: t(key)
									})]
								}, key))
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/home/CompanyIntroduction.tsx
function CompanyIntroduction() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "company-introduction-title",
		className: "\r\n        bg-brand-off-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n          mx-auto grid\r\n          max-w-7xl grid-cols-1\r\n          items-center gap-12\r\n          px-6 sm:px-8\r\n          lg:grid-cols-2 lg:gap-16\r\n        ",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
							children: t("companyIntroduction.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "company-introduction-title",
						className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("companyIntroduction.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-7\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
						children: t("companyIntroduction.description")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-5\r\n              text-sm leading-8\r\n              text-brand-graphite/80\r\n              sm:text-base\r\n            ",
						children: t("companyIntroduction.supportingText")
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}/about`,
						className: "\r\n              group mt-8\r\n              inline-flex items-center gap-3\r\n              text-sm font-semibold\r\n              text-brand-navy\r\n              transition-colors duration-300\r\n              hover:text-brand-copper\r\n              focus-visible:outline-2\r\n              focus-visible:outline-offset-4\r\n              focus-visible:outline-brand-copper\r\n            ",
						children: [/* @__PURE__ */ jsx("span", { children: t("companyIntroduction.cta") }), /* @__PURE__ */ jsx(DirectionArrow, {
							size: 18,
							"aria-hidden": "true",
							className: "\r\n                transition-transform duration-300\r\n                group-hover:translate-x-1\r\n                motion-reduce:transition-none\r\n              "
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative mt-2 lg:mt-0",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "\r\n              absolute -bottom-3 -end-3\r\n              h-full w-full\r\n              rounded-2xl\r\n              border border-brand-copper/40\r\n            "
				}), /* @__PURE__ */ jsx("img", {
					src: "/images/company-introduction.webp",
					alt: t("companyIntroduction.imageAlt"),
					loading: "lazy",
					decoding: "async",
					className: "\r\n              relative z-10\r\n              aspect-[4/3]\r\n              w-full\r\n              rounded-2xl\r\n              object-cover\r\n              shadow-xl\r\n            "
				})]
			})]
		})
	});
}
// src/pages/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
var home_default = UNSAFE_withComponentProps(function HomePage() {
	return /* @__PURE__ */ jsxs("main", { children: [/* @__PURE__ */ jsx(HeroSection, {}), /* @__PURE__ */ jsx(CompanyIntroduction, {})] });
});
// src/pages/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({ default: () => about_default });
var about_default = UNSAFE_withComponentProps(function AboutPage() {
	const { locale } = useParams();
	const { t } = useTranslation("common", { lng: locale === "fa" ? "fa" : "en" });
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("h1", {
			className: "text-4xl font-bold text-brand-navy",
			children: t("about.title")
		})
	});
});
// src/components/shared/SectionPlaceholder.tsx
var SectionPlaceholder_exports = /* @__PURE__ */ __exportAll({ default: () => SectionPlaceholder_default });
var sectionTitleKeys = {
	services: "navigation.services",
	industries: "navigation.industries",
	products: "navigation.products",
	projects: "navigation.projects",
	contact: "navigation.contact",
	"request-quote": "navigation.requestQuote"
};
var SectionPlaceholder_default = UNSAFE_withComponentProps(function SectionPlaceholder() {
	const { locale, section } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const titleKey = section ? sectionTitleKeys[section] : void 0;
	if (!titleKey) return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-brand-navy",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: t("notFound.description")
			}),
			/* @__PURE__ */ jsx(Link, {
				to: `/${currentLocale}`,
				className: "text-brand-blue underline",
				children: t("notFound.home")
			})
		]
	});
	return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 text-center",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-semibold tracking-widest text-brand-copper",
				children: t("brand.name")
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-brand-navy",
				children: t(titleKey)
			}),
			/* @__PURE__ */ jsx("p", {
				className: "max-w-lg leading-8 text-brand-graphite",
				children: t("placeholder.description")
			})
		]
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
		"module": "/assets/entry.client-xoLE0GWg.js",
		"imports": ["/assets/jsx-runtime-Bh5mhta-.js"],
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
			"module": "/assets/root-Cw2GmetA.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-H5P4QrQc.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": ["/assets/root-n_MLRlyj.css"],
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
			"module": "/assets/root-redirect-OVVRFo_l.js",
			"imports": ["/assets/jsx-runtime-Bh5mhta-.js"],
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
			"module": "/assets/locale-layout-0iK938aw.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-H5P4QrQc.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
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
			"module": "/assets/home-DxV32Ri0.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-H5P4QrQc.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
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
			"module": "/assets/about-CrpsvaSQ.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"components/shared/SectionPlaceholder": {
			"id": "components/shared/SectionPlaceholder",
			"parentId": "routes/locale-layout",
			"path": ":section",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/SectionPlaceholder-yhoyDWWu.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-H5P4QrQc.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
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
			"module": "/assets/not-found-D2gDH5pG.js",
			"imports": ["/assets/jsx-runtime-Bh5mhta-.js", "/assets/lib-H5P4QrQc.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-6fcb5bb1.js",
	"version": "6fcb5bb1",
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
	"/",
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
	"components/shared/SectionPlaceholder": {
		id: "components/shared/SectionPlaceholder",
		parentId: "routes/locale-layout",
		path: ":section",
		index: void 0,
		caseSensitive: void 0,
		module: SectionPlaceholder_exports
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
