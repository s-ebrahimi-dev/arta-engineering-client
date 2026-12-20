import { useParams } from "react-router";

import PageMetadata from "../components/seo/PageMetadata";
import ProductCatalog from "../components/products/ProductCatalog";

export default function ProductsPage() {
  const { locale } = useParams();

  const isEnglish = locale === "en";

  const seoTitle = isEnglish
    ? "Industrial Equipment Catalog | Arta Engineering"
    : "کاتالوگ تجهیزات صنعتی آرتا انجینیرینگ | پمپ، شیرآلات و ابزار دقیق";

  const seoDescription = isEnglish
    ? "Explore industrial pumps, gate valves, flow meters, pressure transmitters, electric motors and temperature sensors in the Arta Engineering product catalog."
    : "در کاتالوگ آرتا انجینیرینگ انواع پمپ‌های صنعتی، شیرآلات، فلومتر، ترانسمیتر فشار، موتورهای الکتریکی و سنسورهای دما را مشاهده کنید.";

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={isEnglish ? "en" : "fa"}
      />

      <main>
        <ProductCatalog />
      </main>
    </>
  );
}
