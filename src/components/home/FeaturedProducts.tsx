import { Link, useParams } from "react-router";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";
import { getAssetUrl } from "../../utils/asset-url";
import { featuredProducts } from "../../features/products/data/featured-products";
import { useProducts } from "../../features/products/hooks/use-products";
export default function FeaturedProducts() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
  const { products } = useProducts(featuredProducts);
  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="featured-products-title"
      className="
        bg-white
        py-20
        sm:py-24
        lg:py-28
      "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Heading */}
        <div
          className="
          mb-12
          flex flex-col
          gap-6
          sm:mb-14
          lg:flex-row
          lg:items-end
          lg:justify-between
        "
        >
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 shrink-0 bg-brand-copper"
              />

              <p
                className="
                text-xs font-semibold
                tracking-widest
                text-brand-copper
                sm:text-sm
              "
              >
                {t("featuredProducts.eyebrow")}
              </p>
            </div>

            {/* Title */}
            <h2
              id="featured-products-title"
              className="
                mt-6
                text-3xl font-bold leading-[1.5]
                text-brand-navy
                sm:text-4xl sm:leading-[1.4]
                lg:text-5xl lg:leading-[1.3]
              "
            >
              {t("featuredProducts.title")}
            </h2>

            {/* Description */}
            <p
              className="
              mt-5 max-w-2xl
              text-base leading-8
              text-brand-graphite
              sm:text-lg sm:leading-9
            "
            >
              {t("featuredProducts.description")}
            </p>
          </div>

          {/* View All Products */}
          <Link
            to={`/${currentLocale}/products`}
            className="
              inline-flex min-h-11
              shrink-0 items-center gap-3
              text-sm font-semibold
              text-brand-navy
              transition-colors
              hover:text-brand-copper
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-copper
            "
          >
            <span>{t("featuredProducts.viewAll")}</span>

            <DirectionArrow size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Product Grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-3
        "
        >
          {products.map((product) => (
            <article
              key={product.slug}
              className="
                group flex h-full flex-col
                overflow-hidden
                rounded-2xl
                border border-brand-light-gray
                bg-brand-off-white
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
                motion-reduce:transform-none
              "
            >
              {/* Product Image */}
              <Link
                to={`/${currentLocale}/products/${product.slug}`}
                aria-label={`${t("featuredProducts.viewDetails")}: ${t(product.titleKey)}`}
                className="
    relative block
    aspect-[4/3]
    overflow-hidden
    bg-brand-light-gray
  "
              >
                <img
                  src={getAssetUrl(product.image)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="
                    h-full w-full
                    object-cover
                    transition-transform duration-700
                    group-hover:scale-105
                    motion-reduce:transition-none
                  "
                />

                {/* Image Overlay */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-0
                    bg-gradient-to-t
                    from-brand-navy/15
                    to-transparent
                  "
                />
              </Link>

              {/* Product Content */}
              <div
                className="
                flex flex-1 flex-col
                p-5 sm:p-6
              "
              >
                {/* Product Category */}
                <span
                  className="
                    mb-3 inline-flex w-fit
                    rounded-full
                    bg-brand-copper/10
                    px-3 py-1
                    text-xs font-semibold
                    text-brand-copper
                  "
                >
                  {t(`featuredProducts.categories.${product.category}`)}
                </span>

                {/* Product Title */}
                <h3
                  className="
                  text-lg font-bold
                  leading-8
                  text-brand-navy
                  sm:text-xl
                "
                >
                  {t(product.titleKey)}
                </h3>

                {/* Product Description */}
                <p
                  className="
                  mt-3
                  text-sm leading-7
                  text-brand-graphite
                "
                >
                  {t(product.descriptionKey)}
                </p>

                {/* Product Details Link */}
                <div className="mt-auto pt-6">
                  <Link
                    to={`/${currentLocale}/products/${product.slug}`}
                    className="
                      group/link
                      inline-flex min-h-10
                      items-center gap-2
                      text-sm font-semibold
                      text-brand-blue
                      transition-colors
                      hover:text-brand-copper
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-brand-copper
                    "
                  >
                    <span>{t("featuredProducts.viewDetails")}</span>

                    <DirectionArrow
                      size={17}
                      aria-hidden="true"
                      className={`
                        transition-transform duration-300
                        ${
                          currentLocale === "fa"
                            ? "group-hover/link:-translate-x-1"
                            : "group-hover/link:translate-x-1"
                        }
                      `}
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
