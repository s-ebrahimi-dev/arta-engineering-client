import HeroSection from "../components/home/HeroSection";
import CompanyIntroduction from "../components/home/CompanyIntroduction";
import CoreServices from "../components/home/CoreServices";
import IndustriesWeServe from "../components/home/IndustriesWeServe";
import FeaturedProducts from "../components/home/FeaturedProducts";
import FeaturedProjects from "../components/home/FeaturedProjects";
import OurApproach from "../components/home/OurApproach";
import FinalCTA from "../components/home/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <CompanyIntroduction />

      <CoreServices />

      <IndustriesWeServe />

      <FeaturedProducts />

      <FeaturedProjects />

      <OurApproach />

      <FinalCTA />
    </main>
  );
}
