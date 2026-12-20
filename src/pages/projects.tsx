import { useParams } from "react-router";
import FeaturedProjects from "../components/home/FeaturedProjects";
import PageMetadata from "../components/seo/PageMetadata";

export default function ProjectsPage() {
  const { locale } = useParams();
  const currentLocale = locale === "en" ? "en" : "fa";

  const seoTitle =
    currentLocale === "en"
      ? "Industrial Projects & Solutions | Arta Engineering"
      : "پروژه‌های صنعتی و راهکارهای مهندسی | آرتا انجینیرینگ";

  const seoDescription =
    currentLocale === "en"
      ? "Explore Arta Engineering's industrial projects, including equipment supply, flow control solutions and industrial instrumentation packages."
      : "با نمونه پروژه‌های صنعتی آرتا انجینیرینگ در زمینه تأمین تجهیزات، راهکارهای کنترل جریان و بسته‌های ابزار دقیق صنعتی آشنا شوید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />

      <main>
        <FeaturedProjects showViewAll={false} isProjectsPage={true} />
      </main>
    </>
  );
}
