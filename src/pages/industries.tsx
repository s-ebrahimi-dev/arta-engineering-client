import { useParams } from "react-router";
import IndustriesWeServe from "../components/home/IndustriesWeServe";
import FinalCTA from "../components/home/FinalCTA";
import PageMetadata from "../components/seo/PageMetadata";

export default function IndustriesPage() {
  const { locale } = useParams();
  const currentLocale = locale === "en" ? "en" : "fa";

  const seoTitle =
    currentLocale === "en"
      ? "Industries We Serve | Arta Engineering"
      : "صنایع تحت پوشش آرتا انجینیرینگ | راهکارهای تجهیزات صنعتی";

  const seoDescription =
    currentLocale === "en"
      ? "Explore the industrial sectors served by Arta Engineering and discover equipment supply solutions tailored to different industrial applications."
      : "با صنایع تحت پوشش آرتا انجینیرینگ و راهکارهای تأمین تجهیزات صنعتی متناسب با نیازها و کاربردهای تخصصی هر صنعت آشنا شوید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />

      <main>
        <IndustriesWeServe showExploreLinks={false} />
        <FinalCTA />
      </main>
    </>
  );
}
