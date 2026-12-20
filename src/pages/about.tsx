import { useParams } from "react-router";

import PageMetadata from "../components/seo/PageMetadata";

import AboutHero from "../components/about/AboutHero";
import AboutProfile from "../components/about/AboutProfile";
import AboutMissionVision from "../components/about/AboutMissionVision";
import AboutCoreValues from "../components/about/AboutCoreValues";
import FinalCTA from "../components/home/FinalCTA";

export default function AboutPage() {
  const { locale } = useParams();

  const isEnglish = locale === "en";

  const seoTitle = isEnglish
    ? "About Arta Engineering | Industrial Equipment & Engineering Services"
    : "درباره آرتا انجینیرینگ | تجهیزات صنعتی و خدمات مهندسی";

  const seoDescription = isEnglish
    ? "Discover Arta Engineering, our company profile, mission, vision and core values. Learn about our approach to industrial equipment supply and engineering solutions."
    : "با آرتا انجینیرینگ، معرفی شرکت، مأموریت، چشم‌انداز و ارزش‌های اصلی ما آشنا شوید. درباره رویکرد ما در تأمین تجهیزات صنعتی و ارائه راهکارهای مهندسی بیشتر بدانید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={isEnglish ? "en" : "fa"}
      />

      <main>
        <AboutHero />

        <AboutProfile />

        <AboutMissionVision />

        <AboutCoreValues />

        <FinalCTA />
      </main>
    </>
  );
}
