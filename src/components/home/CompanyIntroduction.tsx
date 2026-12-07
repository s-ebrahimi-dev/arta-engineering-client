import { Link, useParams } from 'react-router'

import { ArrowLeft, ArrowRight } from 'lucide-react'

import { useTranslation } from 'react-i18next'

export default function CompanyIntroduction() {
  const { locale } = useParams()

  const currentLocale = locale === 'en' ? 'en' : 'fa'

  const { t } = useTranslation('common', {
    lng: currentLocale,
  })

  const DirectionArrow =
    currentLocale === 'fa' ? ArrowLeft : ArrowRight

  return (
    <section
      aria-labelledby="company-introduction-title"
      className="
        bg-brand-off-white
        py-20
        sm:py-24
        lg:py-28
      "
    >
      <div
        className="
          mx-auto grid
          max-w-7xl grid-cols-1
          items-center gap-12
          px-6 sm:px-8
          lg:grid-cols-2 lg:gap-16
        "
      >

        {/* Company Introduction Content */}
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
              {t('companyIntroduction.eyebrow')}
            </p>

          </div>

          {/* Section Heading */}
          <h2
            id="company-introduction-title"
            className="
              mt-6
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t('companyIntroduction.title')}
          </h2>

          {/* Main Description */}
          <p
            className="
              mt-7
              text-base leading-8
              text-brand-graphite
              sm:text-lg sm:leading-9
            "
          >
            {t('companyIntroduction.description')}
          </p>

          {/* Supporting Text */}
          <p
            className="
              mt-5
              text-sm leading-8
              text-brand-graphite/80
              sm:text-base
            "
          >
            {t('companyIntroduction.supportingText')}
          </p>

          {/* Learn More Link */}
          <Link
            to={`/${currentLocale}/about`}
            className="
              group mt-8
              inline-flex items-center gap-3
              text-sm font-semibold
              text-brand-navy
              transition-colors duration-300
              hover:text-brand-copper
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-copper
            "
          >
            <span>
              {t('companyIntroduction.cta')}
            </span>

            <DirectionArrow
              size={18}
              aria-hidden="true"
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                motion-reduce:transition-none
              "
            />
          </Link>

        </div>

        {/* Company Image */}
        <div className="relative mt-2 lg:mt-0">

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
            src="/images/company-introduction.webp"
            alt={t('companyIntroduction.imageAlt')}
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
  )
}