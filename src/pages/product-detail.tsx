import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";

import { featuredProducts } from "../features/products/data/featured-products";
import { useProducts } from "../features/products/hooks/use-products";
import ProductOverview from "../components/products/ProductOverview";
import ProductTechnicalInfo from "../components/products/ProductTechnicalInfo";
import ProductFeatures from "../components/products/ProductFeatures";
import ProductSpecifications from "../components/products/ProductSpecifications";
import ProductCatalogDownload from "../components/products/ProductCatalogDownload";
import ProductQuoteCTA from "../components/products/ProductQuoteCTA";
import PageMetadata from "../components/seo/PageMetadata";

export default function ProductDetailPage() {
  const { locale, slug } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
  const { products } = useProducts(featuredProducts);
  const product = products.find((item) => item.slug === slug);

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  if (!product) {
    return (
      <main
        dir={currentLocale === "fa" ? "rtl" : "ltr"}
        className="
          flex min-h-[60vh]
          flex-col items-center
          justify-center gap-5
          bg-brand-off-white
          px-6 text-center
        "
      >
        <h1
          className="
          text-3xl font-bold
          text-brand-navy
        "
        >
          404
        </h1>

        <p className="text-brand-graphite">{t("productDetail.notFound")}</p>

        <Link
          to={`/${currentLocale}/products`}
          className="
            inline-flex items-center gap-2
            text-sm font-semibold
            text-brand-blue
          "
        >
          <DirectionArrow size={17} aria-hidden="true" />

          {t("productDetail.backToProducts")}
        </Link>
      </main>
    );
  }

  const productTitle = t(product.titleKey);

  const productDescription = t(product.descriptionKey);

  const categoryLabel = t(`featuredProducts.categories.${product.category}`);

  // SEO Metadata
  const seoTitle =
    currentLocale === "en"
      ? `${productTitle} | ${categoryLabel} | Arta Engineering`
      : `${productTitle} | ${categoryLabel} | آرتا انجینیرینگ`;

  const seoDescription =
    currentLocale === "en"
      ? `${productDescription} Learn more about ${productTitle}, its product details and available technical information from Arta Engineering.`
      : `${productDescription} اطلاعات بیشتر درباره ${productTitle}، جزئیات محصول و مشخصات فنی موجود را در آرتا انجینیرینگ مشاهده کنید.`;

  const features = (product.featureKeys ?? []).map((key) => t(key));

  const specifications = (product.specifications ?? []).map(
    (specification) => ({
      label: t(specification.labelKey),
      value: specification.value,
    }),
  );
  const catalog = product.catalog?.[currentLocale];
  const quoteHref = `/${currentLocale}/request-quote?product=${encodeURIComponent(product.slug)}`;

  return (
    <>
      <PageMetadata
        title={seoTitle}
        description={seoDescription}
        locale={currentLocale}
      />
      <main
        dir={currentLocale === "fa" ? "rtl" : "ltr"}
        className="
        bg-brand-off-white
        py-12
        sm:py-16
        lg:py-20
      "
      >
        <div
          className="
        mx-auto max-w-7xl
        px-6 sm:px-8
      "
        >
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-9">
            <Link
              to={`/${currentLocale}/products`}
              className="
              inline-flex items-center gap-2
              text-sm font-medium
              text-brand-blue
              transition-colors
              hover:text-brand-copper
            "
            >
              <DirectionArrow size={17} aria-hidden="true" />

              {t("productDetail.backToProducts")}
            </Link>
          </nav>

          {/* Product Overview */}
          <ProductOverview
            eyebrow={t("productDetail.eyebrow")}
            title={productTitle}
            category={categoryLabel}
            description={productDescription}
            image={product.image}
            imageAlt={t(product.titleKey)}
          />

          {/* Additional Product Information */}
          <div
            className="
          mt-16 space-y-12
          sm:mt-20 sm:space-y-14
        "
          >
            {/* Technical Description */}
            {product.technicalDescriptionKey && (
              <ProductTechnicalInfo
                title={t("productDetail.technicalDescription")}
                description={t(product.technicalDescriptionKey)}
              />
            )}

            {/* Product Features */}
            {features.length > 0 && (
              <ProductFeatures
                title={t("productDetail.keyFeatures")}
                features={features}
              />
            )}

            {/* Technical Specifications */}
            {specifications.length > 0 && (
              <ProductSpecifications
                title={t("productDetail.specifications")}
                parameterLabel={t("productDetail.specificationParameter")}
                valueLabel={t("productDetail.specificationValue")}
                specifications={specifications}
                valueAlignment={currentLocale === "fa" ? "right" : "left"}
              />
            )}

            {/* Product Catalog PDF */}
            {catalog && (
              <ProductCatalogDownload
                title={t(catalog.labelKey)}
                fileName={catalog.fileName}
                href={catalog.href}
              />
            )}
          </div>

          {/* Request a Quote */}
          <div className="mt-16 sm:mt-20">
            <ProductQuoteCTA
              title={t("productDetail.requestQuote")}
              href={quoteHref}
              locale={currentLocale}
            />
          </div>
        </div>
      </main>
    </>
  );
}
