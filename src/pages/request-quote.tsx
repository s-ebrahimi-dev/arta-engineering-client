import { useParams } from "react-router";

import { useTranslation } from "react-i18next";

import QuoteHero from "../components/request-quote/QuoteHero";
import QuoteForm from "../components/request-quote/QuoteForm";
export default function RequestQuotePage() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <main dir={currentLocale === "fa" ? "rtl" : "ltr"}>
      <QuoteHero
        eyebrow={t("quotePage.eyebrow")}
        title={t("quotePage.title")}
        description={t("quotePage.description")}
      />
      <QuoteForm locale={currentLocale} />
      {/* Quote Form will be added in the next step */}
    </main>
  );
}
