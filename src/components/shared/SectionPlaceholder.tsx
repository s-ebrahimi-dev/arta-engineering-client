import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

const sectionTitleKeys: Record<string, string> = {
  services: 'navigation.services',
  industries: 'navigation.industries',
  products: 'navigation.products',
  projects: 'navigation.projects',
  contact: 'navigation.contact',
  'request-quote': 'navigation.requestQuote',
}

export default function SectionPlaceholder() {
  const { locale, section } = useParams()

  const currentLocale = locale === 'en' ? 'en' : 'fa'

  const { t } = useTranslation('common', {
    lng: currentLocale,
  })

  const titleKey = section ? sectionTitleKeys[section] : undefined

  if (!titleKey) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-4xl font-bold text-brand-navy">
          404
        </h1>

        <p className="text-brand-graphite">
          {t('notFound.description')}
        </p>

        <Link
          to={`/${currentLocale}`}
          className="text-brand-blue underline"
        >
          {t('notFound.home')}
        </Link>
      </main>
    )
  }

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="text-sm font-semibold tracking-widest text-brand-copper">
        {t('brand.name')}
      </p>

      <h1 className="text-4xl font-bold text-brand-navy">
        {t(titleKey)}
      </h1>

      <p className="max-w-lg leading-8 text-brand-graphite">
        {t('placeholder.description')}
      </p>
    </main>
  )
}