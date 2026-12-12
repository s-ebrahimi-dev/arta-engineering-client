import { useMemo, useState } from "react";

import { Link, useParams } from "react-router";

import { Search, PackageSearch, ArrowLeft, ArrowRight } from "lucide-react";

import { useTranslation } from "react-i18next";

import { featuredProducts } from "../../features/products/data/featured-products";
import { useProducts } from "../../features/products/hooks/use-products";
import type { ProductCategory } from "../../features/products/types";

// Category Filter Type
type CategoryFilter = "all" | ProductCategory;

// Sorting Type
type SortOption = "featured" | "nameAsc" | "nameDesc";

// Category Options
const categoryFilters: {
  value: CategoryFilter;
  labelKey: string;
}[] = [
  {
    value: "all",
    labelKey: "productsPage.filters.all",
  },
  {
    value: "pumps",
    labelKey: "featuredProducts.categories.pumps",
  },
  {
    value: "valves",
    labelKey: "featuredProducts.categories.valves",
  },
  {
    value: "instrumentation",
    labelKey: "featuredProducts.categories.instrumentation",
  },
  {
    value: "electricalEquipment",
    labelKey: "featuredProducts.categories.electricalEquipment",
  },
];

export default function ProductCatalog() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
const { products } = useProducts(featuredProducts);
  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Category Filter State
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");

  // Sorting State
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchTerm
      .trim()
      .normalize("NFC")
      .toLocaleLowerCase(currentLocale);

   let result = products.filter((product) => {
      // Category Filter
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      // Search Filter
      const searchableContent = [
        t(product.titleKey),
        t(product.descriptionKey),
        t(`featuredProducts.categories.${product.category}`),
        product.slug,
      ]
        .join(" ")
        .normalize("NFC")
        .toLocaleLowerCase(currentLocale);

      const matchesSearch =
        normalizedQuery === "" || searchableContent.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });

    // Sorting
    if (sortBy === "nameAsc") {
      result = [...result].sort((a, b) =>
        t(a.titleKey).localeCompare(t(b.titleKey), currentLocale),
      );
    }

    if (sortBy === "nameDesc") {
      result = [...result].sort((a, b) =>
        t(b.titleKey).localeCompare(t(a.titleKey), currentLocale),
      );
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy, currentLocale, t, products]);

  // Reset All Filters
  function resetFilters() {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortBy("featured");
  }

  const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <section
      dir={currentLocale === "fa" ? "rtl" : "ltr"}
      aria-labelledby="products-page-title"
      className="
        bg-brand-off-white
        py-16
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Page Heading */}
        <header className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="
                h-px w-10 shrink-0
                bg-brand-copper
              "
            />

            <p
              className="
              text-xs font-semibold
              tracking-widest
              text-brand-copper
              sm:text-sm
            "
            >
              {t("productsPage.eyebrow")}
            </p>
          </div>

          {/* Title */}
          <h1
            id="products-page-title"
            className="
              mt-6
              text-3xl font-bold
              leading-[1.5]
              text-brand-navy
              sm:text-4xl sm:leading-[1.4]
              lg:text-5xl lg:leading-[1.3]
            "
          >
            {t("productsPage.title")}
          </h1>

          {/* Description */}
          <p
            className="
            mt-5 max-w-2xl
            text-base leading-8
            text-brand-graphite
            sm:text-lg sm:leading-9
          "
          >
            {t("productsPage.description")}
          </p>
        </header>

        {/* Search & Filters */}
        <div
          className="
          mt-12
          rounded-2xl
          border border-brand-light-gray
          bg-white
          p-5 sm:p-6
        "
        >
          {/* Search and Sorting */}
          <div
            className="
            grid grid-cols-1 gap-5
            lg:grid-cols-[1fr_auto]
            lg:items-end
          "
          >
            {/* Search */}
            <div>
              <label
                htmlFor="product-search"
                className="
                  mb-3 block
                  text-sm font-semibold
                  text-brand-navy
                "
              >
                {t("productsPage.searchLabel")}
              </label>

              <div className="relative">
                <Search
                  size={19}
                  aria-hidden="true"
                  className="
                    absolute start-4 top-1/2
                    -translate-y-1/2
                    text-brand-graphite/60
                  "
                />

                <input
                  id="product-search"
                  type="search"
                  dir="auto"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={t("productsPage.searchPlaceholder")}
                  className="
                    min-h-12 w-full
                    rounded-lg
                    border border-brand-light-gray
                    bg-brand-off-white
                    ps-12 pe-4 py-3
                    text-sm text-brand-navy
                    outline-none
                    transition-colors
                    placeholder:text-brand-graphite/50
                    focus:border-brand-copper
                    focus:ring-2
                    focus:ring-brand-copper/15
                  "
                />
              </div>
            </div>

            {/* Sorting */}
            <div className="lg:w-64">
              <label
                htmlFor="product-sort"
                className="
                  mb-3 block
                  text-sm font-semibold
                  text-brand-navy
                "
              >
                {t("productsPage.sort.label")}
              </label>

              <select
                id="product-sort"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="
                  min-h-12 w-full
                  rounded-lg
                  border border-brand-light-gray
                  bg-brand-off-white
                  px-4 py-3
                  text-sm text-brand-navy
                  outline-none
                  transition-colors
                  focus:border-brand-copper
                  focus:ring-2
                  focus:ring-brand-copper/15
                "
              >
                <option value="featured">
                  {t("productsPage.sort.featured")}
                </option>

                <option value="nameAsc">
                  {t("productsPage.sort.nameAsc")}
                </option>

                <option value="nameDesc">
                  {t("productsPage.sort.nameDesc")}
                </option>
              </select>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-7">
            <p
              className="
              mb-3 text-sm font-semibold
              text-brand-navy
            "
            >
              {t("productsPage.filters.label")}
            </p>

            <div
              className="
              flex flex-wrap
              gap-2
            "
            >
              {categoryFilters.map((category) => {
                const isActive = selectedCategory === category.value;

                return (
                  <button
                    key={category.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`
                      min-h-10 rounded-lg
                      border px-4 py-2
                      text-sm font-medium
                      transition-colors duration-200
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-brand-copper
                      ${
                        isActive
                          ? "border-brand-navy bg-brand-navy text-white"
                          : "border-brand-light-gray bg-white text-brand-graphite hover:border-brand-copper hover:text-brand-copper"
                      }
                    `}
                  >
                    {t(category.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Information */}
        <div
          className="
          mt-9 mb-6
          flex flex-wrap
          items-center justify-between
          gap-3
        "
        >
          <p
            aria-live="polite"
            className="
              text-sm font-medium
              text-brand-graphite
            "
          >
            {t("productsPage.resultsCount", {
              count: filteredProducts.length,
            })}
          </p>
        </div>

        {/* Product Results */}
        {filteredProducts.length > 0 ? (
          <div
            className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
          >
            {filteredProducts.map((product) => (
              <article
                key={product.slug}
                className="
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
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
                  tabIndex={-1}
                  aria-hidden="true"
                  className="
                    relative block
                    aspect-[4/3]
                    overflow-hidden
                    bg-white
                  "
                >
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="
                      h-full w-full
                      bg-white
                      object-contain
                      p-5 sm:p-6
                      transition-transform duration-500
                      group-hover:scale-105
                      motion-reduce:transition-none
                    "
                  />
                </Link>

                {/* Product Information */}
                <div
                  className="
                  flex flex-1 flex-col
                  bg-brand-off-white
                  p-5 sm:p-6
                "
                >
                  {/* Category */}
                  <span
                    className="
                    mb-4 inline-flex w-fit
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
                  <h2
                    className="
                    text-lg font-bold
                    leading-8
                    text-brand-navy
                    sm:text-xl
                  "
                  >
                    {t(product.titleKey)}
                  </h2>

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

                  {/* Details Link */}
                  <div className="mt-auto pt-7">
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
        ) : (
          /* Empty State */
          <div
            className="
            flex min-h-72
            flex-col items-center
            justify-center
            rounded-2xl
            border border-dashed
            border-brand-light-gray
            bg-white
            px-6 py-12
            text-center
          "
          >
            <PackageSearch
              size={42}
              strokeWidth={1.4}
              aria-hidden="true"
              className="text-brand-copper"
            />

            <h2
              className="
              mt-5 text-xl font-bold
              text-brand-navy
            "
            >
              {t("productsPage.emptyTitle")}
            </h2>

            <p
              className="
              mt-3 max-w-md
              text-sm leading-7
              text-brand-graphite
            "
            >
              {t("productsPage.emptyDescription")}
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="
                mt-6 rounded-lg
                bg-brand-navy
                px-5 py-3
                text-sm font-semibold
                text-white
                transition-colors
                hover:bg-brand-blue
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-brand-copper
              "
            >
              {t("productsPage.resetFilters")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
