import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

const capabilityKeys = [
  'home.highlights.engineeringSupport',
  'home.highlights.technicalEvaluation',
  'home.highlights.equipmentSourcing',
] as const

export default function HeroSection() {
  const { locale } = useParams()

  const currentLocale = locale === 'en' ? 'en' : 'fa'

  const { t } = useTranslation('common', {
    lng: currentLocale,
  })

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
        src="/images/hero-industrial.png"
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

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-brand-navy/40
        "
      />

      {/* Hero Content */}
      <div
        className="
          relative z-20
          mx-auto w-full max-w-7xl
          px-6 py-20
          sm:px-8
          lg:py-28
        "
      >
        <div className="max-w-4xl text-start">

          {/* Eyebrow */}
          <div className="flex items-center gap-3">

            <span
              className="h-px w-10 shrink-0 bg-brand-copper"
              aria-hidden="true"
            />

            <p className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            ">
              {t('home.eyebrow')}
            </p>

          </div>

          {/* Main Heading */}
          <h1
            id="home-hero-title"
            className={`
              mt-7 max-w-4xl
              text-4xl font-bold leading-[1.5]
              text-white
              sm:text-5xl sm:leading-[1.35]
              lg:text-6xl lg:leading-[1.25]
              ${currentLocale === 'en' ? 'tracking-tight' : 'tracking-normal'}
            `}
          >
            {t('home.title')}
          </h1>

          {/* Description */}
          <p className="
            mt-7 max-w-2xl
            text-base leading-8
            text-slate-200
            sm:text-lg sm:leading-9
          ">
            {t('home.description')}
          </p>

          {/* Call To Action */}
          <div className="
            mt-10 flex flex-col
            items-stretch gap-4
            sm:flex-row sm:items-center
          ">

            {/* Primary CTA */}
            <Link
              to={`/${currentLocale}/services`}
              className="
                inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center
                rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold text-white
                transition-colors duration-300
                hover:bg-white hover:text-brand-navy
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
              "
            >
              {t('home.exploreCapabilities')}
            </Link>

            {/* Secondary CTA */}
            <Link
              to={`/${currentLocale}/request-quote`}
              className="
                inline-flex min-h-12
                w-full sm:w-auto
                items-center justify-center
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
              "
            >
              {t('navigation.requestQuote')}
            </Link>

          </div>

          {/* Engineering Capabilities */}
          <div
            aria-label={t('home.capabilitiesLabel')}
            className="
              mt-12 flex flex-wrap
              items-center gap-x-7 gap-y-4
              border-t border-white/20
              pt-6
            "
          >

            {capabilityKeys.map((key) => (
              <div
                key={key}
                className="flex items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="
                    size-1.5 shrink-0
                    rounded-full
                    bg-brand-copper
                  "
                />

                <span className="
                  text-sm font-medium
                  text-slate-200
                ">
                  {t(key)}
                </span>
              </div>
            ))}

          </div>

        </div>
      </div>

    </section>
  )
}