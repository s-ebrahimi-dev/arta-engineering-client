import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Languages,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import {
  loginAdmin,
  getCurrentAdmin,
  isDemoAdminMode,
} from "../features/admin-auth/api/admin-auth.api";
import { AdminApiError } from "../features/admin/api/admin-api.client";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const language = i18n.resolvedLanguage ?? i18n.language;
  const isPersian = language.startsWith("fa");
  const isDemoLogin = isDemoAdminMode();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isActive = true;

    async function checkSession() {
      try {
        await getCurrentAdmin();

        if (isActive) {
          navigate("/admin/overview", { replace: true });
        }
      } catch (error) {
        if (!isActive) return;

        if (!(error instanceof AdminApiError) || error.status !== 401) {
          setErrorMessage(t("adminDashboard.login.genericError"));
        }
      } finally {
        if (isActive) {
          setIsCheckingSession(false);
        }
      }
    }

    void checkSession();

    return () => {
      isActive = false;
    };
  }, [navigate, t]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await loginAdmin({
        email: email.trim(),
        password,
      });

      navigate("/admin/overview", { replace: true });
    } catch (error) {
      if (error instanceof AdminApiError) {
        if (error.status === 401) {
          setErrorMessage(t("adminDashboard.login.invalidCredentials"));
        } else if (error.status === 429) {
          setErrorMessage(t("adminDashboard.login.rateLimited"));
        } else {
          setErrorMessage(t("adminDashboard.login.genericError"));
        }
      } else {
        setErrorMessage(t("adminDashboard.login.genericError"));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function toggleLanguage() {
    await i18n.changeLanguage(isPersian ? "en" : "fa");
  }

  return (
    <main
      dir={isPersian ? "rtl" : "ltr"}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-navy px-4 py-10 sm:px-6"
    >
      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 h-[500px] w-[500px] rounded-full border border-white/10"
      />

      <section className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden min-h-[600px] flex-col justify-between overflow-hidden bg-brand-navy p-10 text-white lg:flex xl:p-14">
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full border border-white/10"
          />

          <div className="relative">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-copper">
              <ShieldCheck size={30} strokeWidth={1.7} />
            </div>

            <p className="text-sm font-semibold tracking-[0.2em] text-brand-copper">
              ARTA ENGINEERING
            </p>

            <h1 className="mt-5 max-w-sm text-3xl leading-relaxed font-semibold">
              {t("adminDashboard.brandSubtitle")}
            </h1>
          </div>

          <div className="relative">
            <div className="mb-5 h-px w-16 bg-brand-copper" />

            <p className="text-sm leading-7 text-white/60">ARTA ENGINEERING</p>
          </div>
        </div>

        {/* Login panel */}
        <div className="flex min-h-[600px] flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
          {/* Top actions */}
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white">
                <ShieldCheck size={23} />
              </div>

              <span className="text-sm font-bold tracking-wider text-brand-navy">
                ARTA ENGINEERING
              </span>
            </div>

            <button
              type="button"
              onClick={() => void toggleLanguage()}
              className="ms-auto flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-light-gray"
              aria-label={t("adminDashboard.common.language")}
            >
              <Languages size={17} />

              <span>
                {isPersian
                  ? t("adminDashboard.common.english")
                  : t("adminDashboard.common.persian")}
              </span>
            </button>
          </div>

          {/* Form heading */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold tracking-widest text-brand-copper">
              ARTA ENGINEERING
            </p>

            <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">
              {t("adminDashboard.login.title")}
            </h2>

            <p className="mt-3 text-sm leading-7 text-brand-graphite/70">
              {t("adminDashboard.login.description")}
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-semibold text-brand-graphite"
              >
                {isDemoLogin
                  ? isPersian
                    ? "نام کاربری"
                    : "Username"
                  : t("adminDashboard.login.email")}
              </label>

              <input
                id="admin-email"
                type={isDemoLogin ? "text" : "email"}
                name="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={
                  isDemoLogin
                    ? isPersian
                      ? "نام کاربری خود را وارد کنید"
                      : "Enter your username"
                    : t("adminDashboard.login.emailPlaceholder")
                }
                autoComplete="username"
                required
                disabled={isCheckingSession || isSubmitting}
                dir="ltr"
                className="w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3.5 text-left text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-semibold text-brand-graphite"
              >
                {t("adminDashboard.login.password")}
              </label>

              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("adminDashboard.login.passwordPlaceholder")}
                  autoComplete="current-password"
                  required
                  disabled={isCheckingSession || isSubmitting}
                  dir="ltr"
                  className="w-full rounded-lg border border-brand-light-gray bg-white py-3 pl-4 pr-12 text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/35 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  disabled={isCheckingSession || isSubmitting}
                  className="absolute inset-y-0 right-3 flex items-center text-brand-graphite/50 transition hover:text-brand-navy disabled:cursor-not-allowed"
                  aria-label={
                    showPassword
                      ? t("adminDashboard.login.hidePassword")
                      : t("adminDashboard.login.showPassword")
                  }
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
              >
                {errorMessage}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={
                isCheckingSession || isSubmitting || !email.trim() || !password
              }
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-brand-copper px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-copper/90 focus:outline-none focus:ring-4 focus:ring-brand-copper/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCheckingSession || isSubmitting ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />

                  <span>
                    {isCheckingSession
                      ? t("adminDashboard.common.loading")
                      : t("adminDashboard.login.submitting")}
                  </span>
                </>
              ) : (
                t("adminDashboard.login.submit")
              )}
            </button>
          </form>

          {/* Back to website */}
          <Link
            to={isPersian ? "/fa" : "/en"}
            className="mt-8 inline-flex items-center justify-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue"
          >
            {isPersian ? (
              <>
                <ArrowLeft size={17} />
                {t("adminDashboard.login.backToWebsite")}
              </>
            ) : (
              <>
                {t("adminDashboard.login.backToWebsite")}
                <ArrowLeft size={17} />
              </>
            )}
          </Link>
        </div>
      </section>
    </main>
  );
}
