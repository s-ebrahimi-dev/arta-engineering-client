import { Link, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

type Locale = 'fa' | 'en'

export default function LanguageSwitcher() {
  const { locale } = useParams()
  const { pathname, search, hash } = useLocation()

  const currentLocale: Locale = locale === 'fa' ? 'fa' : 'en'

  const targetLocale: Locale =
    currentLocale === 'fa' ? 'en' : 'fa'

  const { t } = useTranslation('common', {
    lng: currentLocale,
  })

  const localePattern = /^\/(fa|en)(?=\/|$)/

  const targetPath = localePattern.test(pathname)
    ? pathname.replace(localePattern, `/${targetLocale}`)
    : `/${targetLocale}`

  const label =
    targetLocale === 'en'
      ? t('language.english')
      : t('language.persian')

  const ariaLabel =
    targetLocale === 'en'
      ? t('language.switchToEnglish')
      : t('language.switchToPersian')

  return (
    <Link
      to={{
        pathname: targetPath,
        search,
        hash,
      }}
      lang={targetLocale}
      dir={targetLocale === 'fa' ? 'rtl' : 'ltr'}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="
        inline-flex
        min-h-10
        items-center
        justify-center
        rounded-lg
        border
        border-brand-light-gray
        px-4
        py-2
        text-sm
        font-semibold
        text-brand-navy
        transition-colors
        hover:border-brand-copper
        hover:text-brand-copper
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-brand-copper
      "
    >
      {label}
    </Link>
  )
}