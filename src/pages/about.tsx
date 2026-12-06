import { useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

export default function AboutPage() {
  const { locale } = useParams()

  const language = locale === 'fa' ? 'fa' : 'en'

  const { t } = useTranslation('common', {
    lng: language,
  })

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-off-white">
      <h1 className="text-4xl font-bold text-brand-navy">
        {t('about.title')}
      </h1>
    </main>
  )
}