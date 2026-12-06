import { useParams } from 'react-router'

export default function HomePage() {
  const { locale } = useParams()
  const isPersian = locale === 'fa'

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-off-white px-6 text-center">
      <div>
        <p className="text-sm font-semibold tracking-widest text-brand-copper">
          ARTA ENGINEERING
        </p>

        <h1 className="mt-5 text-4xl font-bold text-brand-navy">
          {isPersian
            ? 'راهکارهای مهندسی برای صنایع'
            : 'Engineering Solutions for Industry'}
        </h1>

        <p className="mt-4 text-brand-graphite">
          {isPersian
            ? 'مهندسی برای تداوم و اطمینان در عملیات صنعتی.'
            : 'Engineering Reliable Operations'}
        </p>
      </div>
    </main>
  )
}