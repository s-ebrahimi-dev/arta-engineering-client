import { useParams } from "react-router";

import { useTranslation } from "react-i18next";

import { services } from "../../features/services/data/services";
import { getAssetUrl } from "../../utils/asset-url";
export default function ServicesCatalog() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  return (
    <section
      id="services-catalog"
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="services-catalog-title"
      className="
        scroll-mt-24
        bg-white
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
              {t("servicesPage.catalog.eyebrow")}
            </p>
          </div>

          {/* Title */}
          <h2
            id="services-catalog-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("servicesPage.catalog.title")}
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
            {t("servicesPage.catalog.description")}
          </p>
        </div>

        {/* Services Grid */}
        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2
            lg:grid-cols-6
          "
        >
          {services.map((service) => {
            const Icon = service.Icon;

            return (
              <article
                key={service.id}
                className={`
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-brand-off-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${service.gridClass}
                `}
              >
                {/* Service Image */}
                <div
                  className="
                    relative aspect-[16/10]
                    overflow-hidden
                    bg-brand-light-gray
                  "
                >
                  {/* Image Fallback */}
                  <div
                    aria-hidden="true"
                    className="
                      absolute inset-0
                      grid place-items-center
                      text-brand-navy/20
                    "
                  >
                    <Icon size={56} strokeWidth={1.2} />
                  </div>

                  {/* Main Image */}
                  <img
                    src={getAssetUrl(service.image)}
                    alt=""
                    aria-hidden="true"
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
                      from-brand-navy/40
                      via-transparent
                      to-transparent
                    "
                  />

                  {/* Service Icon */}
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

                 
                </div>

                {/* Service Content */}
                <div
                  className="
                    flex flex-1 flex-col
                    p-5 sm:p-6
                  "
                >
                  {/* Service Title */}
                  <h3
                    className="
                      text-xl font-bold
                      leading-8
                      text-brand-navy
                    "
                  >
                    {t(service.titleKey)}
                  </h3>

                  {/* Service Description */}
                  <p
                    className="
                      mt-4
                      text-sm leading-7
                      text-brand-graphite
                    "
                  >
                    {t(service.descriptionKey)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
