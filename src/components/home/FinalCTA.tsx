import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";

export default function FinalCTA() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="final-cta-title"
      className="
  relative isolate
  overflow-hidden
  bg-brand-navy
  py-16
  text-white
  sm:py-20
  lg:py-24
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

      {/* Main Content */}
      <div
        className="
        relative z-10
        mx-auto
        max-w-7xl
        px-6 sm:px-8
      "
      >
        <div
          className="
          max-w-4xl
          text-start
        "
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="
                h-px w-10 shrink-0
                bg-brand-copper
              "
            />

            <p
              className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            "
            >
              {t("finalCta.eyebrow")}
            </p>
          </div>

          {/* Main Heading */}
          <h2
            id="final-cta-title"
            className="
              mt-7
              max-w-3xl
              text-3xl font-bold
              leading-[1.5]
              text-white
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("finalCta.title")}
          </h2>

          {/* Description */}
          <p
            className="
            mt-6
            max-w-2xl
            text-base leading-8
            text-slate-300
            sm:text-lg sm:leading-9
          "
          >
            {t("finalCta.description")}
          </p>

          {/* CTA Button */}
          <div className="mt-9">
            <Link
              to={`/${currentLocale}/request-quote`}
              className="
                group
                inline-flex min-h-12
                items-center justify-center
                gap-3
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold
                text-white
                shadow-sm
                transition-all duration-300
                hover:bg-white
                hover:text-brand-navy
                hover:shadow-lg
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              <span>{t("finalCta.button")}</span>

              <DirectionArrow
                size={18}
                aria-hidden="true"
                className={`
                  transition-transform duration-300
                  ${
                    currentLocale === "fa"
                      ? "group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }
                  motion-reduce:transition-none
                `}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
