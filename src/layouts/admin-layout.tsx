import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import {
  LayoutDashboard,
  ClipboardList,
  MessageSquareText,
  LoaderCircle,
  LogOut,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

import {
  getCurrentAdmin,
  logoutAdmin,
  type AdminUser,
} from "../features/admin-auth/api/admin-auth.api";

import { AdminApiError } from "../features/admin/api/admin-api.client";

export default function AdminLayout() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isPersian = language.startsWith("fa");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Verify the admin session before rendering the dashboard.
  useEffect(() => {
    let isActive = true;

    async function verifySession() {
      try {
        const currentAdmin = await getCurrentAdmin();

        if (isActive) {
          setAdmin(currentAdmin);
          setErrorMessage("");
        }
      } catch (error) {
        if (!isActive) return;

        if (error instanceof AdminApiError && error.status === 401) {
          navigate("/admin/login", { replace: true });
        } else {
          setErrorMessage(t("adminDashboard.errors.generic"));
        }
      } finally {
        if (isActive) {
          setIsCheckingSession(false);
        }
      }
    }

    void verifySession();

    return () => {
      isActive = false;
    };
  }, [navigate, t, retryCount]);

  // Logout the current admin.
  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setErrorMessage("");

    try {
      await logoutAdmin();

      navigate("/admin/login", { replace: true });
    } catch {
      setErrorMessage(t("adminDashboard.errors.generic"));
    } finally {
      setIsLoggingOut(false);
    }
  }

  // Session verification loading state.
  if (isCheckingSession) {
    return (
      <main
        dir={isPersian ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-brand-off-white"
      >
        <LoaderCircle size={32} className="animate-spin text-brand-copper" />
      </main>
    );
  }

  // Session verification error state.
  if (!admin) {
    return (
      <main
        dir={isPersian ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-brand-off-white px-4"
      >
        <div className="w-full max-w-md rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm">
          <p className="text-sm leading-7 text-red-600">
            {errorMessage || t("adminDashboard.errors.generic")}
          </p>

          <button
            type="button"
            onClick={() => {
              setIsCheckingSession(true);
              setRetryCount((current) => current + 1);
            }}
            className="mt-5 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue"
          >
            {t("adminDashboard.common.retry")}
          </button>
        </div>
      </main>
    );
  }

  return (
    <div
      dir={isPersian ? "rtl" : "ltr"}
      className="min-h-screen bg-brand-off-white"
    >
      {/* Mobile sidebar overlay */}
      {isMobileSidebarOpen && (
        <button
          type="button"
          aria-label={isPersian ? "بستن منو" : "Close navigation"}
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-brand-navy/40 lg:hidden"
        />
      )}
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 start-0 z-40 flex w-64 flex-col border-e border-brand-light-gray bg-white px-5 py-6 shadow-xl transition-transform duration-300 lg:translate-x-0 lg:shadow-none ${
          isMobileSidebarOpen
            ? "translate-x-0"
            : isPersian
              ? "translate-x-full"
              : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="mb-12 flex items-center justify-between gap-2">
          <Link
            to="/admin/overview"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-copper">
              <ShieldCheck size={24} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-wider text-brand-navy">
                ARTA ENGINEERING
              </p>

              <p className="mt-1 text-xs text-brand-graphite/50">
                {t("adminDashboard.brandSubtitle")}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label={isPersian ? "بستن منو" : "Close navigation"}
            className="rounded-lg p-2 text-brand-graphite transition hover:bg-brand-light-gray lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <p className="mb-4 px-3 text-xs font-semibold tracking-wider text-brand-graphite/40">
            {t("adminDashboard.navigation.overview")}
          </p>

          <NavLink
            onClick={() => setIsMobileSidebarOpen(false)}
            to="/admin/overview"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-navy text-white"
                  : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"
              }`
            }
          >
            <LayoutDashboard size={19} />

            <span>{t("adminDashboard.navigation.overview")}</span>
          </NavLink>
          <NavLink
            onClick={() => setIsMobileSidebarOpen(false)}
            to="/admin/quote-requests"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-navy text-white"
                  : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"
              }`
            }
          >
            <ClipboardList size={19} />

            <span>{t("adminDashboard.navigation.quoteRequests")}</span>
          </NavLink>
          <NavLink
            onClick={() => setIsMobileSidebarOpen(false)}
            to="/admin/contact-inquiries"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-navy text-white"
                  : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"
              }`
            }
          >
            <MessageSquareText size={19} />

            <span>{t("adminDashboard.navigation.contactInquiries")}</span>
          </NavLink>
        </nav>

        {/* Admin information */}
        <div className="border-t border-brand-light-gray pt-5">
          <p
            className="truncate text-sm font-semibold text-brand-navy"
            dir="ltr"
          >
            {admin.email}
          </p>

          <p className="mt-1 text-xs text-brand-graphite/50">
            {t("adminDashboard.brandSubtitle")}
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-h-screen lg:ps-64">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-brand-light-gray bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label={isPersian ? "باز کردن منو" : "Open navigation"}
              aria-expanded={isMobileSidebarOpen}
              className="rounded-lg p-2 text-brand-navy transition hover:bg-brand-light-gray"
            >
              <Menu size={22} />
            </button>

            <ShieldCheck size={24} className="text-brand-copper" />

            <span className="text-sm font-bold tracking-wider text-brand-navy">
              ARTA ENGINEERING
            </span>
          </div>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-brand-navy">
              {t("adminDashboard.brandSubtitle")}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span
              dir="ltr"
              className="hidden text-sm text-brand-graphite/60 sm:block"
            >
              {admin.email}
            </span>

            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={isLoggingOut}
              className="inline-flex items-center gap-2 rounded-xl border border-brand-light-gray px-3 py-2.5 text-sm font-medium text-brand-graphite transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            >
              {isLoggingOut ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <LogOut size={17} />
              )}

              <span>
                {isLoggingOut
                  ? t("adminDashboard.common.loggingOut")
                  : t("adminDashboard.common.logout")}
              </span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          {errorMessage && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}

          <Outlet />
        </main>
      </div>
    </div>
  );
}
