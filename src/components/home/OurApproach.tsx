import { useParams } from "react-router";

import {
  ClipboardList,
  ClipboardCheck,
  PackageSearch,
  Truck,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { useTranslation } from "react-i18next";

import { approachSteps } from "../../features/approach/data/approach-steps";

import type { ApproachIconName } from "../../features/approach/types";

interface OurApproachProps {
  variant?: "timeline" | "cards";
}
// Icon Mapping
const approachIcons: Record<ApproachIconName, LucideIcon> = {
  requirements: ClipboardList,
  evaluation: ClipboardCheck,
  sourcing: PackageSearch,
  delivery: Truck,
};

export default function OurApproach({
  variant = "timeline",
}: OurApproachProps) {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="our-approach-title"
      className={`
  py-20
  sm:py-24
  lg:py-28
  ${variant === "cards" ? "bg-brand-off-white" : "bg-white"}
`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div className="mb-14 max-w-3xl">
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
              {t("ourApproach.eyebrow")}
            </p>
          </div>

          {/* Title */}
          <h2
            id="our-approach-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("ourApproach.title")}
          </h2>

          {/* Description */}
          <p
            className="
            mt-5 max-w-2xl
            text-base leading-8
            text-brand-graphite
            sm:text-lg sm:leading-9
          "
          >
            {t("ourApproach.description")}
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Timeline Connectors */}
          {variant === "timeline" && (
            <>
              {/* Mobile Connector */}
              <div
                aria-hidden="true"
                className="
          absolute start-[27px]
          top-7 bottom-7
          w-px
          bg-brand-light-gray
          md:hidden
        "
              />

              {/* Desktop Connector */}
              <div
                aria-hidden="true"
                className="
          absolute start-[12.5%] end-[12.5%]
          top-7
          hidden h-px
          bg-brand-light-gray
          md:block
        "
              />
            </>
          )}

          <ol
            aria-label={t("ourApproach.stepsLabel")}
            className={
              variant === "cards"
                ? `
          grid grid-cols-1
          gap-5
          sm:grid-cols-2
          lg:grid-cols-4
        `
                : `
          relative grid grid-cols-1
          gap-9
          md:grid-cols-4 md:gap-6
        `
            }
          >
            {approachSteps.map((step) => {
              const Icon = approachIcons[step.icon];

              return (
                <li
                  key={step.number}
                  className={
                    variant === "cards"
                      ? `
                flex h-full flex-col
                min-w-0
                rounded-2xl
                border border-brand-light-gray
                bg-white
                p-5
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-lg
                motion-reduce:transform-none
                sm:p-6
              `
                      : "relative z-10 min-w-0"
                  }
                >
                  <div
                    className={
                      variant === "cards"
                        ? "flex h-full flex-col gap-5"
                        : `
                  flex items-start gap-4
                  md:flex-col
                  md:items-center
                  md:gap-5
                  md:text-center
                `
                    }
                  >
                    {/* Step Header */}
                    {variant === "cards" ? (
                      <div className="flex items-center justify-between">
                        {/* Step Icon */}
                        <div
                          className="
                    grid size-12 shrink-0
                    place-items-center
                    rounded-xl
                    bg-brand-navy
                    text-brand-copper
                  "
                        >
                          <Icon
                            size={22}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </div>

                        {/* Step Number */}
                        <p
                          dir="ltr"
                          className="
                    text-sm font-bold
                    tracking-widest
                    text-brand-copper
                  "
                        >
                          {step.number}
                        </p>
                      </div>
                    ) : (
                      /* Timeline Icon */
                      <div
                        className="
                  relative z-10
                  grid size-14 shrink-0
                  place-items-center
                  rounded-full
                  border-4 border-white
                  bg-brand-navy
                  text-brand-copper
                  shadow-sm
                "
                      >
                        <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                      </div>
                    )}

                    {/* Step Content */}
                    <div
                      className={
                        variant === "cards"
                          ? "min-w-0 flex-1"
                          : `
                    min-w-0 flex-1
                    pt-1
                    md:flex-none
                    md:pt-0
                  `
                      }
                    >
                      {/* Step Number - Timeline Variant */}
                      {variant === "timeline" && (
                        <p
                          dir="ltr"
                          className="
                    text-xs font-bold
                    tracking-widest
                    text-brand-copper
                  "
                        >
                          {step.number}
                        </p>
                      )}

                      {/* Step Title */}
                      <h3
                        className="
                  mt-2
                  text-lg font-bold
                  leading-8
                  text-brand-navy
                  sm:text-xl
                "
                      >
                        {t(step.titleKey)}
                      </h3>

                      {/* Step Description */}
                      <p
                        className="
                  mt-3
                  text-sm leading-7
                  text-brand-graphite
                  md:mx-auto
                "
                      >
                        {t(step.descriptionKey)}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
