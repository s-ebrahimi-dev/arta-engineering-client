import { useParams } from "react-router";

import { ClipboardCheck, Award, ShieldCheck, UsersRound } from "lucide-react";

import { useTranslation } from "react-i18next";

const valueItems = [
  {
    key: "technicalClarity",
    Icon: ClipboardCheck,
  },
  {
    key: "qualityFocus",
    Icon: Award,
  },
  {
    key: "reliability",
    Icon: ShieldCheck,
  },
  {
    key: "collaboration",
    Icon: UsersRound,
  },
] as const;

export default function AboutCoreValues() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="about-core-values-title"
      className="
        bg-brand-off-white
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
              {t("about.values.eyebrow")}
            </p>
          </div>

          {/* Section Title */}
          <h2
            id="about-core-values-title"
            className="
              mt-5
              text-3xl font-bold
              leading-[1.5]
              text-brand-navy
              sm:mt-6 sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("about.values.title")}
          </h2>

          {/* Section Description */}
          <p
            className="
              mt-5 max-w-2xl
              text-base leading-8
              text-brand-graphite
              sm:text-lg sm:leading-9
            "
          >
            {t("about.values.description")}
          </p>
        </div>

        {/* Core Values Grid */}
        <div
          className="
            grid grid-cols-1 gap-5
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {valueItems.map(({ key, Icon }) => (
            <article
              key={key}
              className="
                flex h-full flex-col
                rounded-2xl
                border border-brand-light-gray
                bg-white
                p-6
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-lg
                motion-reduce:transform-none
                motion-reduce:transition-none
              "
            >
              {/* Value Icon */}
              <div
                aria-hidden="true"
                className="
                  grid size-12 place-items-center
                  rounded-xl
                  border border-brand-copper/20
                  bg-brand-copper/10
                  text-brand-copper
                "
              >
                <Icon size={24} strokeWidth={1.7} />
              </div>

              {/* Value Title */}
              <h3
                className="
                  mt-6
                  text-lg font-bold
                  leading-8
                  text-brand-navy
                  sm:text-xl
                "
              >
                {t(`about.values.items.${key}.title`)}
              </h3>

              {/* Value Description */}
              <p
                className="
                  mt-3
                  text-sm leading-7
                  text-brand-graphite
                "
              >
                {t(`about.values.items.${key}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
