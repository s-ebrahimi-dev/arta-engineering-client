import { Navigate, Outlet, useParams } from 'react-router'

import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function LocaleLayout() {
  const { locale } = useParams()

  if (locale !== 'fa' && locale !== 'en') {
    return <Navigate to="/fa" replace />
  }

  return (
    <div
      lang={locale}
      dir={locale === 'fa' ? 'rtl' : 'ltr'}
      className="flex min-h-screen flex-col"
    >
      <Header />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}