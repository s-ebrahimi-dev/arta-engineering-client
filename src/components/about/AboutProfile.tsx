import { useParams } from "react-router";

import { useTranslation } from "react-i18next";
import { getAssetUrl } from "../../utils/asset-url";
export default function AboutProfile() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="about-profile-title"
      className="
        bg-brand-off-white
        py-14
        sm:py-20
        lg:py-28
      "
    >
      <div
        className="
          mx-auto grid
          max-w-7xl grid-cols-1
          items-center gap-8
          px-6 sm:px-8 sm:gap-12
          lg:grid-cols-2 lg:gap-16
        "
      >
        {/* Company Profile Content */}
        <div className="max-w-2xl">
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
              {t("about.profile.eyebrow")}
            </p>
          </div>

          {/* Section Heading */}
          <h2
            id="about-profile-title"
            className="
              mt-5
              text-3xl font-bold
              leading-[1.5]
              text-brand-navy
              sm:mt-6 sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("about.profile.title")}
          </h2>

          {/* Main Description */}
          <p
            className="
              mt-5
              text-base leading-7
              text-brand-graphite
              sm:mt-7 sm:text-lg sm:leading-9
            "
          >
            {t("about.profile.description")}
          </p>

          {/* Supporting Text */}
          <p
            className="
              mt-4
              text-sm leading-7
              text-brand-graphite/80
              sm:mt-5 sm:text-base sm:leading-8
            "
          >
            {t("about.profile.supportingText")}
          </p>
        </div>

        {/* Company Image */}
        <div className="relative">
          {/* Decorative Border */}
          <div
            aria-hidden="true"
            className="
              absolute -bottom-3 -end-3
              h-full w-full
              rounded-2xl
              border border-brand-copper/40
            "
          />

          {/* Main Image */}
          <img
            src={getAssetUrl("/images/company-introduction.webp")}
            alt={t("about.profile.imageAlt")}
            loading="lazy"
            decoding="async"
            className="
              relative z-10
              aspect-[4/3]
              w-full
              rounded-2xl
              object-cover
              shadow-xl
            "
          />
        </div>
      </div>
    </section>
  );
}
