import { useParams } from "react-router";
import ServicesHero from "../components/services/ServicesHero";
import ServicesCatalog from "../components/services/ServicesCatalog";
import OurApproach from "../components/home/OurApproach";
import FinalCTA from "../components/home/FinalCTA";
import PageMetadata from "../components/seo/PageMetadata";

export default function ServicesPage() {
  const { locale } = useParams();
  const currentLocale = locale === "en" ? "en" : "fa";

  const seoTitle =
    currentLocale === "en"
      ? "Industrial Engineering Services | Arta Engineering"
      : "خدمات مهندسی صنعتی و تأمین تجهیزات | آرتا انجینیرینگ";

  const seoDescription =
    currentLocale === "en"
      ? "Discover Arta Engineering's industrial engineering services, equipment supply solutions and project-oriented approach for industrial applications."
      : "با خدمات مهندسی صنعتی آرتا انجینیرینگ، راهکارهای تأمین تجهیزات و رویکرد ما در ارائه راهکارهای متناسب با پروژه‌های صنعتی آشنا شوید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />

      <main>
        <ServicesHero />
        <ServicesCatalog />
        <OurApproach variant="cards" />
        <FinalCTA />
      </main>
    </>
  );
}
