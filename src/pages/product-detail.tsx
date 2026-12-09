import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";

import { featuredProducts } from "../features/products/data/featured-products";

export default function ProductDetailPage() {
  const { locale, slug } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const product = featuredProducts.find((item) => item.slug === slug);

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  if (!product) {
    return (
      <main
        className="
        flex min-h-[60vh]
        flex-col items-center
        justify-center gap-5
        px-6 text-center
      "
      >
        <h1 className="text-3xl font-bold text-brand-navy">404</h1>

        <p className="text-brand-graphite">
          {t("featuredProducts.detail.notFound")}
        </p>

        <Link
          to={`/${currentLocale}/products`}
          className="
            text-sm font-semibold
            text-brand-blue underline
          "
        >
          {t("featuredProducts.detail.backToProducts")}
        </Link>
      </main>
    );
  }

  const categoryKey = `featuredProducts.categories.${product.category}`;

  return (
    <main
      className="
      bg-brand-off-white
      py-16 sm:py-20 lg:py-24
    "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Back to Products */}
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

          <span>{t("featuredProducts.detail.backToProducts")}</span>
        </Link>

        {/* Product Details */}
        <section
          className="
          mt-10 grid grid-cols-1
          items-center gap-10
          lg:grid-cols-2 lg:gap-16
        "
        >
          {/* Product Image */}
          <div
            className="
            overflow-hidden
            rounded-2xl
            border border-brand-light-gray
            bg-white
            shadow-sm
          "
          >
            <img
              src={product.image}
              alt={t(product.titleKey)}
              className="
                aspect-[4/3]
                h-full w-full
                object-cover
              "
            />
          </div>

          {/* Product Information */}
          <div>
            <p
              className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            "
            >
              {t("featuredProducts.detail.eyebrow")}
            </p>

            <p
              className="
              mt-5 text-sm font-medium
              text-brand-blue
            "
            >
              {t(categoryKey)}
            </p>

            <h1
              className="
              mt-4
              text-3xl font-bold leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
            "
            >
              {t(product.titleKey)}
            </h1>

            <div
              className="
              mt-8 h-px w-full
              bg-brand-light-gray
            "
            />

            <h2
              className="
              mt-8 text-xl font-bold
              text-brand-navy
            "
            >
              {t("featuredProducts.detail.overview")}
            </h2>

            <p
              className="
              mt-4
              text-base leading-8
              text-brand-graphite
            "
            >
              {t(product.descriptionKey)}
            </p>

            {/* Request a Quote */}
            <Link
              to={`/${currentLocale}/request-quote?product=${product.slug}`}
              className="
                mt-9
                inline-flex min-h-12
                items-center justify-center
                gap-3 rounded-lg
                bg-brand-copper
                px-7 py-3
                text-sm font-semibold text-white
                transition-colors duration-300
                hover:bg-brand-navy
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
              "
            >
              <span>{t("featuredProducts.detail.requestQuote")}</span>

              <DirectionArrow size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
