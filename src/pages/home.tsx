import { useParams } from "react-router";

import HeroSection from "../components/home/HeroSection";
import CompanyIntroduction from "../components/home/CompanyIntroduction";
import CoreServices from "../components/home/CoreServices";
import IndustriesWeServe from "../components/home/IndustriesWeServe";
import FeaturedProducts from "../components/home/FeaturedProducts";
import FeaturedProjects from "../components/home/FeaturedProjects";
import OurApproach from "../components/home/OurApproach";
import FinalCTA from "../components/home/FinalCTA";
import PageMetadata from "../components/seo/PageMetadata";
export default function HomePage() {
  const { locale } = useParams();

  const isEnglish = locale === "en";

  const seoTitle = isEnglish
    ? "Arta Engineering | Industrial Equipment & Engineering Solutions"
    : "آرتا انجینیرینگ | تأمین تجهیزات صنعتی و راهکارهای مهندسی";

  const seoDescription = isEnglish
    ? "Explore industrial pumps, valves, instrumentation and electrical equipment, alongside engineering services and project solutions from Arta Engineering."
    : "آرتا انجینیرینگ؛ ارائه‌دهنده تجهیزات صنعتی شامل پمپ‌ها، شیرآلات، ابزار دقیق و تجهیزات الکتریکی، همراه با خدمات مهندسی و راهکارهای پروژه‌های صنعتی.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={isEnglish ? "en" : "fa"}
      />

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
    </>
  );
}
