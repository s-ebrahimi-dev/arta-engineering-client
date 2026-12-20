import { useEffect } from "react";
import { Navigate, Outlet, useParams } from "react-router";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import i18n from "../i18n/config";

export default function LocaleLayout() {
  const { locale } = useParams();

  // Synchronize i18next and HTML document with URL locale.
  useEffect(() => {
    if (locale !== "fa" && locale !== "en") {
      return;
    }

    document.documentElement.lang = locale;

    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";

    if (i18n.resolvedLanguage !== locale) {
      void i18n.changeLanguage(locale);
    }
  }, [locale]);

  if (locale !== "fa" && locale !== "en") {
    return <Navigate to="/fa" replace />;
  }

  return (
    <div
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col"
    >
      <Header />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}
