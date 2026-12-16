import { useParams } from "react-router";

import { Target, Eye } from "lucide-react";

import { useTranslation } from "react-i18next";

export default function AboutMissionVision() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="about-mission-vision-title"
      className="
        bg-white
        py-16
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-3xl sm:mb-14">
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
              {t("about.missionVision.eyebrow")}
            </p>
          </div>

          {/* Section Title */}
          <h2
            id="about-mission-vision-title"
            className="
              mt-5
              text-3xl font-bold
              leading-[1.5]
              text-brand-navy
              sm:mt-6 sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("about.missionVision.title")}
          </h2>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Mission Card */}
          <article
            aria-labelledby="about-mission-title"
            className="
              relative isolate overflow-hidden
              rounded-2xl
              bg-brand-navy
              p-6
              text-white
              sm:p-8 lg:p-10
            "
          >
            {/* Decorative Circle */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -end-16 -top-20
                size-56
                rounded-full
                border border-white/10
              "
            />

            <div className="relative z-10">
              {/* Icon */}
              <div
                className="
                  grid size-14 place-items-center
                  rounded-xl
                  border border-brand-copper/30
                  bg-brand-copper/10
                  text-brand-copper
                "
              >
                <Target size={27} strokeWidth={1.6} aria-hidden="true" />
              </div>

              {/* Heading */}
              <h3
                id="about-mission-title"
                className="
                  mt-7
                  text-2xl font-bold
                  leading-9
                  text-white
                  sm:text-3xl
                "
              >
                {t("about.missionVision.missionTitle")}
              </h3>

              {/* Description */}
              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm leading-8
                  text-slate-300
                  sm:text-base sm:leading-9
                "
              >
                {t("about.missionVision.missionDescription")}
              </p>
            </div>
          </article>

          {/* Vision Card */}
          <article
            aria-labelledby="about-vision-title"
            className="
              relative isolate overflow-hidden
              rounded-2xl
              border border-brand-light-gray
              bg-brand-off-white
              p-6
              text-brand-graphite
              sm:p-8 lg:p-10
            "
          >
            {/* Decorative Circle */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -end-16 -top-20
                size-56
                rounded-full
                border border-brand-copper/15
              "
            />

            <div className="relative z-10">
              {/* Icon */}
              <div
                className="
                  grid size-14 place-items-center
                  rounded-xl
                  border border-brand-copper/20
                  bg-brand-copper/10
                  text-brand-copper
                "
              >
                <Eye size={27} strokeWidth={1.6} aria-hidden="true" />
              </div>

              {/* Heading */}
              <h3
                id="about-vision-title"
                className="
                  mt-7
                  text-2xl font-bold
                  leading-9
                  text-brand-navy
                  sm:text-3xl
                "
              >
                {t("about.missionVision.visionTitle")}
              </h3>

              {/* Description */}
              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm leading-8
                  text-brand-graphite
                  sm:text-base sm:leading-9
                "
              >
                {t("about.missionVision.visionDescription")}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
