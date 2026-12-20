import { useParams } from "react-router";
import { useTranslation } from "react-i18next";

import QuoteHero from "../components/request-quote/QuoteHero";
import QuoteForm from "../components/request-quote/QuoteForm";
import PageMetadata from "../components/seo/PageMetadata";

export default function RequestQuotePage() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const quoteTitle = t("quotePage.title");
  const quoteDescription = t("quotePage.description");

  const seoTitle =
    currentLocale === "en"
      ? `${quoteTitle} | Arta Engineering`
      : `${quoteTitle} | آرتا انجینیرینگ`;

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={quoteDescription}
        locale={currentLocale}
      />

      <main dir={currentLocale === "fa" ? "rtl" : "ltr"}>
        <QuoteHero
          eyebrow={t("quotePage.eyebrow")}
          title={quoteTitle}
          description={quoteDescription}
        />

        <QuoteForm locale={currentLocale} />
      </main>
    </>
  );
}
