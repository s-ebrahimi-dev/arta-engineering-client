import { useEffect, useState } from "react";

import { Link, NavLink, useLocation, useParams } from "react-router";

import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import LanguageSwitcher from "./LanguageSwitcher";
import { mainNavigation } from "./navigation";
import { getAssetUrl } from "../../utils/asset-url";
export default function Header() {
  const { locale } = useParams();
  const { pathname } = useLocation();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isHeaderCompact = isScrolled && !isMobileMenuOpen;
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);
  // Header Scroll Behavior
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const navigationLinks = (isMobile = false) =>
    mainNavigation.map((item) => (
      <NavLink
        key={item.path}
        to={`/${currentLocale}/${item.path}`}
        onClick={() => setIsMobileMenuOpen(false)}
        className={({ isActive }) =>
          [
            "block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
            isActive
              ? "text-brand-copper"
              : "text-brand-graphite hover:text-brand-copper",
            isMobile ? "w-full" : "",
          ].join(" ")
        }
      >
        {t(item.labelKey)}
      </NavLink>
    ));

  return (
    <header
      className={`
    fixed inset-x-0 top-0 z-50
    flex justify-center
    transition-[padding] duration-400 ease-in-out
   ${isHeaderCompact ? "px-3 pt-3 sm:px-6 sm:pt-4" : "px-0 pt-0"}
  `}
    >
      <div
        className={`
    w-full
   transition-[max-width,border-radius,box-shadow,background-color]
duration-400 ease-in-out
    ${
      isHeaderCompact
        ? `
  max-w-6xl
  overflow-hidden
  rounded-2xl
  border border-brand-light-gray
  bg-brand-off-white/95
  shadow-xl
  backdrop-blur-xl
`
        : `
  max-w-full
  rounded-none
  border-b border-brand-light-gray
  bg-brand-off-white/95
  backdrop-blur
`
    }
  `}
      >
        {/* Header Main Container */}
        <div
          className={`
    mx-auto flex w-full max-w-7xl
    items-center justify-between gap-4
    px-4 sm:px-6 lg:px-8
    transition-all duration-400 ease-in-out
    ${isHeaderCompact ? "py-3 sm:px-5 lg:px-6" : "py-4"}
  `}
        >
          {/* Brand Logo */}
          <Link
            to={`/${currentLocale}`}
            aria-label={t("brand.name")}
            className="inline-flex shrink-0 items-center gap-3"
          >
            {/* Brand Symbol */}
            <img
              src={getAssetUrl("/images/brand/arta-symbol-light.svg")}
              alt=""
              aria-hidden="true"
              className="size-10 shrink-0 object-contain"
            />

            {/* Brand Name & Tagline */}
            <span className="flex flex-col">
              <span className="text-sm font-bold tracking-wider text-brand-navy">
                {t("brand.name")}
              </span>

              <span className="mt-1 hidden text-xs text-brand-graphite sm:block">
                {t("brand.tagline")}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 xl:flex">
            <nav
              aria-label={t("navigation.primary")}
              className="flex items-center gap-1"
            >
              {navigationLinks()}
            </nav>

            <LanguageSwitcher />

            <Link
              to={`/${currentLocale}/request-quote`}
              className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-brand-copper px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper"
            >
              {t("navigation.requestQuote")}
            </Link>
          </div>

          {/* Mobile Header Controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <LanguageSwitcher />

            <button
              type="button"
              aria-label={
                isMobileMenuOpen
                  ? t("navigation.closeMenu")
                  : t("navigation.openMenu")
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen((previous) => !previous)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-light-gray text-brand-navy transition-colors hover:border-brand-copper hover:text-brand-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper"
            >
              {isMobileMenuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          aria-hidden={!isMobileMenuOpen}
          inert={!isMobileMenuOpen}
          className={`
    grid overflow-hidden
    bg-brand-off-white
    transition-[grid-template-rows,opacity]
    duration-500
    ease-[cubic-bezier(0.22,1,0.36,1)]
    motion-reduce:transition-none
    xl:hidden
    ${
      isMobileMenuOpen
        ? "grid-rows-[1fr] opacity-100"
        : "grid-rows-[0fr] opacity-0 pointer-events-none"
    }
  `}
        >
          <div className="min-h-0 overflow-hidden border-t border-brand-light-gray">
            <nav
              aria-label={t("navigation.primary")}
              className="
        mx-auto flex max-w-7xl
        flex-col gap-1
        px-4 py-4 sm:px-6
      "
            >
              {navigationLinks(true)}

              <Link
                to={`/${currentLocale}/request-quote`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="
          mt-3 inline-flex min-h-11
          items-center justify-center
          rounded-lg bg-brand-copper
          px-4 py-3
          text-sm font-semibold
          text-white
          transition-colors
          hover:bg-brand-navy
        "
              >
                {t("navigation.requestQuote")}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
