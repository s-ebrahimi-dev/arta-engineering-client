import { Link, useParams } from 'react-router'

import {
  ArrowLeft,
  ArrowRight,
  Settings2,
  Gauge,
  DraftingCompass,
  PackageSearch,
  Factory,
} from 'lucide-react'

import { useTranslation } from 'react-i18next'

const serviceItems = [
  {
    number: '01',
    titleKey: 'servicesList.equipmentSupply',
    descriptionKey: 'coreServices.items.equipmentSupply.description',
    image: '/images/services/industrial-equipment-supply.jpeg',
    Icon: Settings2,
    gridClass: 'lg:col-span-2',
  },
  {
    number: '02',
    titleKey: 'servicesList.instrumentation',
    descriptionKey: 'coreServices.items.instrumentation.description',
    image: '/images/services/instrumentation-control.jpg',
    Icon: Gauge,
    gridClass: 'lg:col-span-2',
  },
  {
    number: '03',
    titleKey: 'servicesList.engineering',
    descriptionKey: 'coreServices.items.engineering.description',
    image: '/images/services/engineering-solutions.jpg',
    Icon: DraftingCompass,
    gridClass: 'lg:col-span-2',
  },
  {
    number: '04',
    titleKey: 'servicesList.procurement',
    descriptionKey: 'coreServices.items.procurement.description',
    image: '/images/services/procurement-services.jpg',
    Icon: PackageSearch,
    gridClass: 'lg:col-span-3',
  },
  {
    number: '05',
    titleKey: 'servicesList.projectSupport',
    descriptionKey: 'coreServices.items.projectSupport.description',
    image: '/images/services/industrial-project-support.jpg',
    Icon: Factory,
    gridClass: 'lg:col-span-3',
  },
] as const

export default function CoreServices() {
  const { locale } = useParams()

  const currentLocale = locale === 'en' ? 'en' : 'fa'

  const { t } = useTranslation('common', {
    lng: currentLocale,
  })

  const DirectionArrow =
    currentLocale === 'fa' ? ArrowLeft : ArrowRight

  return (
    <section
      aria-labelledby="core-services-title"
      className="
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

            <p className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            ">
              {t('coreServices.eyebrow')}
            </p>

          </div>

          {/* Title */}
          <h2
            id="core-services-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t('coreServices.title')}
          </h2>

          {/* Description */}
          <p className="
            mt-5 max-w-2xl
            text-base leading-8
            text-brand-graphite
            sm:text-lg sm:leading-9
          ">
            {t('coreServices.description')}
          </p>

        </div>

        {/* Services Grid */}
        <div className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-6
        ">

          {serviceItems.map((item) => {
            const Icon = item.Icon

            const imagePath = item.image

            return (
              <article
                key={item.number}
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
                  ${item.gridClass}
                `}
              >

                {/* Card Image */}
                <div className="
                  relative aspect-[16/10]
                  overflow-hidden
                  bg-brand-light-gray
                ">

                  {/* Image Fallback */}
                  <div className="
                    absolute inset-0
                    grid place-items-center
                    text-brand-navy/20
                  ">
                    <Icon size={56} strokeWidth={1.2} />
                  </div>

                  {/* Main Image */}
                  <img
                    src={imagePath}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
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
                  <div className="
                    absolute top-4 start-4
                    grid size-11 place-items-center
                    rounded-lg
                    bg-brand-navy/90
                    text-brand-copper
                    backdrop-blur-sm
                  ">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  {/* Service Number */}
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

                </div>

                {/* Card Content */}
                <div className="
                  flex flex-1 flex-col
                  p-5 sm:p-6
                ">

                  {/* Service Title */}
                  <h3 className="
                    text-xl font-bold
                    leading-8
                    text-brand-navy
                  ">
                    {t(item.titleKey)}
                  </h3>

                  {/* Service Description */}
                  <p className="
                    mt-4
                    text-sm leading-7
                    text-brand-graphite
                  ">
                    {t(item.descriptionKey)}
                  </p>

                  {/* Learn More Link */}
                  <div className="mt-auto pt-7">

                    <Link
                      to={`/${currentLocale}/services`}
                      aria-label={`${t('coreServices.learnMore')}: ${t(item.titleKey)}`}
                      className={`
                        group/link
                        inline-flex items-center gap-2
                        text-sm font-semibold
                        text-brand-blue
                        transition-colors
                        hover:text-brand-copper
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-brand-copper
                      `}
                    >
                      <span>
                        {t('coreServices.learnMore')}
                      </span>

                      <DirectionArrow
                        size={17}
                        aria-hidden="true"
                        className={`
                          transition-transform duration-300
                          ${
                            currentLocale === 'fa'
                              ? 'group-hover/link:-translate-x-1'
                              : 'group-hover/link:translate-x-1'
                          }
                        `}
                      />
                    </Link>

                  </div>

                </div>

              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}