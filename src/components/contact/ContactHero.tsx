import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";

export default function ContactHero() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="contact-hero-title"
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
              {t("contactPage.hero.eyebrow")}
            </p>
          </div>

          {/* Main Heading */}
          <h1
            id="contact-hero-title"
            className="
              mt-6 max-w-4xl
              text-3xl font-bold
              leading-[1.5]
              text-white
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("contactPage.hero.title")}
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
            {t("contactPage.hero.description")}
          </p>

          {/* Call To Action */}
          <div
            className="
              mt-8 flex flex-col
              items-stretch gap-4
              sm:flex-row sm:items-center
            "
          >
            {/* Primary CTA */}
            <Link
              to={`/${currentLocale}/request-quote`}
              className="
                group inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center gap-3
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold
                text-white
                transition-colors duration-300
                hover:bg-white hover:text-brand-navy
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              <span>{t("contactPage.hero.primaryCta")}</span>

              <DirectionArrow
                size={17}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  motion-reduce:transition-none
                "
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              to={`/${currentLocale}/services`}
              className="
                group inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center gap-3
                rounded-lg
                border border-white/50
                px-7 py-3
                text-sm font-semibold
                text-white
                transition-colors duration-300
                hover:border-brand-copper
                hover:bg-brand-copper
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              <span>{t("contactPage.hero.secondaryCta")}</span>

              <DirectionArrow
                size={17}
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  motion-reduce:transition-none
                "
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
