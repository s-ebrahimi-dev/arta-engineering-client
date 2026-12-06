import { useEffect } from 'react'
import { useNavigate } from 'react-router'

export default function RootRedirect() {
  const navigate = useNavigate()

  useEffect(() => {
    navigate('/fa', {
      replace: true,
    })
  }, [navigate])

  return (
    <main
      lang="fa"
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-brand-off-white"
    >
      <p className="text-brand-graphite">
        در حال انتقال به نسخه فارسی...
      </p>
    </main>
  )
}