import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  PackageSearch,
  Settings2,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { getAssetUrl } from "../../utils/asset-url";
const capabilityItems = [
  {
    key: "home.highlights.engineeringSupport",
    Icon: Settings2,
  },
  {
    key: "home.highlights.technicalEvaluation",
    Icon: ClipboardCheck,
  },
  {
    key: "home.highlights.equipmentSourcing",
    Icon: PackageSearch,
  },
] as const;

export default function HeroSection() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="home-hero-title"
      className="
        relative isolate flex
        min-h-[560px] items-center
        overflow-hidden
        bg-brand-navy text-white
        sm:min-h-[640px]
        lg:min-h-[680px]
      "
    >
      {/* Background Image */}
      <img
        src={getAssetUrl("/images/hero-industrial.png")}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="
          absolute inset-0 z-0
          h-full w-full
          object-cover object-center
        "
      />

      {/* Subtle Dark Overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-brand-navy/60
        "
      />

      {/* Hero Content */}
      <div
        className="
          relative z-20
          mx-auto w-full max-w-7xl
         px-6 pt-28 pb-16
sm:px-8 sm:py-20
lg:py-28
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
              {t("home.eyebrow")}
            </p>
          </div>

          {/* Main Heading */}
          <h1
            id="home-hero-title"
            className={`
             mt-5 max-w-4xl
text-4xl font-bold leading-[1.4]
sm:mt-7
              text-white
              sm:text-5xl sm:leading-[1.35]
              lg:text-6xl lg:leading-[1.25]
              ${currentLocale === "en" ? "tracking-tight" : "tracking-normal"}
            `}
          >
            {t("home.title")}
          </h1>

          {/* Description */}
          <p
            className="
             mt-5 max-w-2xl
text-base leading-8
sm:mt-7
              text-slate-200
              sm:text-lg sm:leading-9
            "
          >
            {t("home.description")}
          </p>

          {/* Call To Action */}
          <div
            className="
              mt-8 flex flex-col
sm:mt-10
              items-stretch gap-4
              sm:flex-row sm:items-center
            "
          >
            {/* Primary CTA */}
            <Link
              to={`/${currentLocale}/services`}
              className="
                group inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center gap-3
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold text-white
                transition-colors duration-300
                hover:bg-white hover:text-brand-navy
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              <span>{t("home.exploreCapabilities")}</span>

              <DirectionArrow
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              to={`/${currentLocale}/request-quote`}
              className="
                group inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center gap-3
                rounded-lg
                border border-white/50
                px-7 py-3
                text-sm font-semibold text-white
                transition-colors duration-300
                hover:border-brand-copper
                hover:bg-brand-copper
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
                motion-reduce:transition-none
              "
            >
              <span>{t("navigation.requestQuote")}</span>

              <DirectionArrow
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>

          {/* Engineering Capabilities */}
          <div className="mt-10 border-t border-white/20 pt-6">
            {/* Capabilities Label */}
            <p
              className="
                mb-5 text-xs font-semibold
                tracking-wider text-slate-300
              "
            >
              {t("home.capabilitiesLabel")}
            </p>

            {/* Capabilities List */}
            <ul
              className="
  grid grid-cols-2 items-center
  justify-items-center
  gap-x-4 gap-y-4
  sm:flex sm:flex-wrap
  sm:gap-x-8 sm:gap-y-5
"
            >
              {capabilityItems.map(({ key, Icon }) => (
                <li
                  key={key}
                  className="
  flex w-full min-w-0
  items-center justify-center gap-2
  last:col-span-2
  last:w-auto
  last:justify-self-center
  sm:w-auto sm:gap-3
"
                >
                  <Icon
                    size={19}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-brand-copper"
                  />

                  <span
                    className="
          min-w-0 text-sm font-medium
          text-slate-200
        "
                  >
                    {t(key)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
