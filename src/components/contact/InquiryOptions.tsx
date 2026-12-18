import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  PackageSearch,
  DraftingCompass,
} from "lucide-react";

import { useTranslation } from "react-i18next";

const inquiryOptions = [
  {
    id: "quote",
    titleKey: "contactPage.inquiryOptions.items.quote.title",
    descriptionKey: "contactPage.inquiryOptions.items.quote.description",
    actionKey: "contactPage.inquiryOptions.items.quote.action",
    path: "request-quote",
    Icon: ClipboardList,
  },
  {
    id: "products",
    titleKey: "contactPage.inquiryOptions.items.products.title",
    descriptionKey: "contactPage.inquiryOptions.items.products.description",
    actionKey: "contactPage.inquiryOptions.items.products.action",
    path: "products",
    Icon: PackageSearch,
  },
  {
    id: "services",
    titleKey: "contactPage.inquiryOptions.items.services.title",
    descriptionKey: "contactPage.inquiryOptions.items.services.description",
    actionKey: "contactPage.inquiryOptions.items.services.action",
    path: "services",
    Icon: DraftingCompass,
  },
] as const;

export default function InquiryOptions() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="inquiry-options-title"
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
              {t("contactPage.inquiryOptions.eyebrow")}
            </p>
          </div>

          {/* Title */}
          <h2
            id="inquiry-options-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("contactPage.inquiryOptions.title")}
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
            {t("contactPage.inquiryOptions.description")}
          </p>
        </div>

        {/* Inquiry Options Grid */}
        <div
          className="
            grid grid-cols-1 gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {inquiryOptions.map((option) => {
            const Icon = option.Icon;

            return (
              <article
                key={option.id}
                className="
                  group flex h-full flex-col
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                  p-6
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  sm:p-8
                "
              >
                {/* Option Icon */}
                <div
                  className="
                    grid size-14
                    place-items-center
                    rounded-xl
                    bg-brand-navy
                    text-brand-copper
                    transition-colors duration-300
                    group-hover:bg-brand-copper
                    group-hover:text-white
                    motion-reduce:transition-none
                  "
                >
                  <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
                </div>

                {/* Option Title */}
                <h3
                  className="
                    mt-7
                    text-xl font-bold
                    leading-8
                    text-brand-navy
                  "
                >
                  {t(option.titleKey)}
                </h3>

                {/* Option Description */}
                <p
                  className="
                    mt-4
                    text-sm leading-7
                    text-brand-graphite
                  "
                >
                  {t(option.descriptionKey)}
                </p>

                {/* Action Link */}
                <div className="mt-auto pt-7">
                  <Link
                    to={`/${currentLocale}/${option.path}`}
                    className="
                      group/link
                      inline-flex min-h-10
                      items-center gap-2
                      rounded-sm
                      text-sm font-semibold
                      text-brand-blue
                      transition-colors
                      hover:text-brand-copper
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-brand-copper
                    "
                  >
                    <span>{t(option.actionKey)}</span>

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
                        motion-reduce:transition-none
                      `}
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        {/* Inquiry Tracking */}
        <div
          className="
    mt-10
    flex flex-col
    items-start
    justify-between
    gap-6
    rounded-2xl
    bg-brand-navy
    p-6
    sm:p-8
    lg:flex-row
    lg:items-center
  "
        >
          {/* Tracking Information */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <p
              className="
        text-xs font-semibold
        tracking-widest
        text-brand-copper
        sm:text-sm
      "
            >
              {t("contactPage.tracking.eyebrow")}
            </p>

            {/* Title */}
            <h3
              className="
        mt-3
        text-xl font-bold
        leading-8
        text-white
        sm:text-2xl
      "
            >
              {t("contactPage.tracking.title")}
            </h3>

            {/* Description */}
            <p
              className="
        mt-3
        text-sm leading-7
        text-slate-300
      "
            >
              {t("contactPage.tracking.description")}
            </p>
          </div>

          {/* Tracking Link */}
          <Link
            to={`/${currentLocale}/track-inquiry`}
            className="
      group inline-flex min-h-12
      w-full shrink-0
      items-center justify-center gap-3
      rounded-lg
      bg-brand-copper
      px-6 py-3
      text-sm font-semibold
      text-white
      transition-colors duration-300
      hover:bg-white
      hover:text-brand-navy
      focus-visible:outline-2
      focus-visible:outline-offset-4
      focus-visible:outline-brand-copper
      motion-reduce:transition-none
      sm:w-auto
    "
          >
            <span>{t("contactPage.tracking.action")}</span>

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
    </section>
  );
}
