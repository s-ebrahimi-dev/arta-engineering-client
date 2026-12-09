import HeroSection from '../components/home/HeroSection'
import CompanyIntroduction from '../components/home/CompanyIntroduction'
import CoreServices from '../components/home/CoreServices'

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <CompanyIntroduction />

      <CoreServices />
    </main>
  )
}