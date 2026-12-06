import { useParams } from 'react-router'

export default function AboutPage() {
  const { locale } = useParams()

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-off-white">
      <h1 className="text-4xl font-bold text-brand-navy">
        {locale === 'fa' ? 'درباره ما' : 'About Us'}
      </h1>
    </main>
  )
}