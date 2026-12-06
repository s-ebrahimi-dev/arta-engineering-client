import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold text-brand-navy">
        404
      </h1>

      <p className="text-brand-graphite">
        Page Not Found
      </p>

      <Link to="/en" className="text-brand-blue underline">
        Back to Home
      </Link>
    </main>
  )
}