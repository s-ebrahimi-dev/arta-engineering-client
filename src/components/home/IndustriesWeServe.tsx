import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  Flame,
  FlaskConical,
  Zap,
  Droplets,
  Factory,
} from "lucide-react";

import { useTranslation } from "react-i18next";

const industryItems = [
  {
    number: "01",
    titleKey: "industries.items.oilGas.title",
    descriptionKey: "industries.items.oilGas.description",
    imageAltKey: "industries.items.oilGas.imageAlt",
    image: "/images/industries/oil-gas.jpeg",
    Icon: Flame,
    gridClass: "lg:col-span-2",
  },
  {
    number: "02",
    titleKey: "industries.items.petrochemical.title",
    descriptionKey: "industries.items.petrochemical.description",
    imageAltKey: "industries.items.petrochemical.imageAlt",
    image: "/images/industries/petrochemical.jpg",
    Icon: FlaskConical,
    gridClass: "lg:col-span-2",
  },
  {
    number: "03",
    titleKey: "industries.items.powerGeneration.title",
    descriptionKey: "industries.items.powerGeneration.description",
    imageAltKey: "industries.items.powerGeneration.imageAlt",
    image: "/images/industries/power-generation.jpg",
    Icon: Zap,
    gridClass: "lg:col-span-2",
  },
  {
    number: "04",
    titleKey: "industries.items.waterWastewater.title",
    descriptionKey: "industries.items.waterWastewater.description",
    imageAltKey: "industries.items.waterWastewater.imageAlt",
    image: "/images/industries/water-wastewater.jpeg",
    Icon: Droplets,
    gridClass: "lg:col-span-3",
  },
  {
    number: "05",
    titleKey: "industries.items.manufacturing.title",
    descriptionKey: "industries.items.manufacturing.description",
    imageAltKey: "industries.items.manufacturing.imageAlt",
    image: "/images/industries/industrial-manufacturing.webp",
    Icon: Factory,
    gridClass: "lg:col-span-3",
  },
] as const;

export default function IndustriesWeServe() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="industries-title"
      className="
        bg-brand-off-white
        py-20
        sm:py-24
        lg:py-28
      "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div className="mb-12 max-w-3xl sm:mb-14">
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
              {t("industries.eyebrow")}
            </p>
          </div>

          {/* Title */}
          <h2
            id="industries-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("industries.title")}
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
            {t("industries.description")}
          </p>
        </div>

        {/* Industries Grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-6
        "
        >
          {industryItems.map((item) => {
            const Icon = item.Icon;

            return (
              <article
                key={item.number}
                className={`
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${item.gridClass}
                `}
              >
                {/* Industry Image */}
                <div
                  className="
                  relative aspect-[16/10]
                  overflow-hidden
                  bg-brand-navy
                "
                >
                  {/* Image Fallback */}
                  <div
                    className="
                    absolute inset-0
                    grid place-items-center
                    text-brand-copper/70
                  "
                  >
                    <Icon size={64} strokeWidth={1.2} />
                  </div>

                  {/* Main Image */}
                  <img
                    src={item.image}
                    alt={t(item.imageAltKey)}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="
                      absolute inset-0
                      h-full w-full
                      object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                      motion-reduce:transition-none
                    "
                  />

                  {/* Image Overlay */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0
                      bg-gradient-to-t
                      from-brand-navy/90
                      via-brand-navy/20
                      to-transparent
                    "
                  />

                  {/* Industry Icon */}
                  <div
                    className="
                    absolute top-4 start-4
                    grid size-11 place-items-center
                    rounded-lg
                    bg-brand-navy/90
                    text-brand-copper
                    backdrop-blur-sm
                  "
                  >
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  {/* Industry Number */}
                  <span
                    dir="ltr"
                    className="
                      absolute top-5 end-5
                      text-sm font-semibold
                      tracking-widest
                      text-white
                    "
                  >
                    {item.number}
                  </span>

                  {/* Industry Title */}
                  <h3
                    className="
                    absolute bottom-5 start-5 end-5
                    text-xl font-bold
                    leading-8
                    text-white
                    sm:text-2xl
                  "
                  >
                    {t(item.titleKey)}
                  </h3>
                </div>

                {/* Industry Content */}
                <div
                  className="
                  flex flex-1 flex-col
                  p-5 sm:p-6
                "
                >
                  <p
                    className="
                    text-sm leading-7
                    text-brand-graphite
                  "
                  >
                    {t(item.descriptionKey)}
                  </p>

                  {/* Explore Link */}
                  <div className="mt-auto pt-7">
                    <Link
                      to={`/${currentLocale}/industries`}
                      aria-label={`${t("industries.explore")}: ${t(item.titleKey)}`}
                      className="
                        group/link
                        inline-flex items-center gap-2
                        text-sm font-semibold
                        text-brand-blue
                        transition-colors
                        hover:text-brand-copper
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-brand-copper
                      "
                    >
                      <span>{t("industries.explore")}</span>

                      <DirectionArrow
                        size={17}
                        aria-hidden="true"
                        className={`
                          transition-transform duration-300
                          ${
                            currentLocale === "fa"
                              ? "group-hover/link:-translate-x-1"
                              : "group-hover/link:translate-x-1"
                          }
                        `}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
