import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enCommon from "./locales/en/common.json";
import faCommon from "./locales/fa/common.json";

const LANGUAGE_STORAGE_KEY = "arta-admin-language";

// Get the current URL path.
const currentPath =
  typeof window !== "undefined" ? window.location.pathname : "/";

// Detect the locale from public website routes.
const routeLocale = currentPath.match(/^\/(fa|en)(?=\/|$)/)?.[1];

// Detect admin dashboard routes.
const isAdminRoute =
  currentPath === "/admin" || currentPath.startsWith("/admin/");

// Read the saved admin language only on admin routes.
const savedLanguage =
  isAdminRoute && typeof window !== "undefined"
    ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    : null;

// Determine initial language.
const initialLanguage =
  routeLocale === "en" || routeLocale === "fa"
    ? routeLocale
    : savedLanguage === "en" || savedLanguage === "fa"
      ? savedLanguage
      : "fa";

// Persist language changes only inside Admin Dashboard.
i18n.on("languageChanged", (language) => {
  if (
    typeof window !== "undefined" &&
    (window.location.pathname === "/admin" ||
      window.location.pathname.startsWith("/admin/")) &&
    (language === "en" || language === "fa")
  ) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }
});

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
    },
    fa: {
      common: faCommon,
    },
  },

  lng: initialLanguage,
  fallbackLng: "en",

  supportedLngs: ["en", "fa"],

  defaultNS: "common",
  ns: ["common"],

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
