import { Navigate, Outlet, useParams } from 'react-router'

export default function LocaleLayout() {
  const { locale } = useParams()

  if (locale !== 'fa' && locale !== 'en') {
    return <Navigate to="/en" replace />
  }

  return (
    <div
      lang={locale}
      dir={locale === 'fa' ? 'rtl' : 'ltr'}
      className="min-h-screen"
    >
      <Outlet />
    </div>
  )
}