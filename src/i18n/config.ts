import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enCommon from "./locales/en/common.json";
import faCommon from "./locales/fa/common.json";

const LANGUAGE_STORAGE_KEY = "arta-admin-language";

const savedLanguage =
  typeof window !== "undefined"
    ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    : null;

const initialLanguage =
  savedLanguage === "en" || savedLanguage === "fa" ? savedLanguage : "fa";

// Persist language changes.
i18n.on("languageChanged", (language) => {
  if (
    typeof window !== "undefined" &&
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
