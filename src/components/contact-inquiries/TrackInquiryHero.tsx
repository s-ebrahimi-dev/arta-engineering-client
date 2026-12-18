import { useParams } from "react-router";

import { useTranslation } from "react-i18next";

export default function TrackInquiryHero() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="tracking-hero-title"
      className="
        relative isolate
        overflow-hidden
        bg-brand-navy
        pt-32 pb-16
        text-white
        sm:pt-36 sm:pb-20
        lg:pt-40 lg:pb-24
      "
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -end-24 -top-32
          size-80
          rounded-full
          border border-white/10
          sm:size-96
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -end-12 -top-20
          size-56
          rounded-full
          border border-brand-copper/20
          sm:size-72
        "
      />

      {/* Hero Content */}
      <div
        className="
          relative z-10
          mx-auto w-full max-w-7xl
          px-6 sm:px-8
        "
      >
        <div className="max-w-4xl text-start">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-brand-copper"
            />

            <p
              className="
                text-xs font-semibold
                tracking-widest
                text-brand-copper
                sm:text-sm
              "
            >
              {t("trackingPage.hero.eyebrow")}
            </p>
          </div>

          {/* Main Heading */}
          <h1
            id="tracking-hero-title"
            className="
              mt-6 max-w-4xl
              text-3xl font-bold
              leading-[1.5]
              text-white
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("trackingPage.hero.title")}
          </h1>

          {/* Description */}
          <p
            className="
              mt-5 max-w-3xl
              text-base leading-8
              text-slate-300
              sm:text-lg sm:leading-9
            "
          >
            {t("trackingPage.hero.description")}
          </p>
        </div>
      </div>
    </section>
  );
}
