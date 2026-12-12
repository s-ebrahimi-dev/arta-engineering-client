import { useTranslation } from "react-i18next";

import { featuredProducts } from "../../features/products/data/featured-products";
import { useProducts } from "../../features/products/hooks/use-products";
import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";

interface ProductRequirementsProps {
  locale: string;

  values: Pick<QuoteFormData, "productSlug" | "quantity" | "requestType">;

  onFieldChange: QuoteFieldChangeHandler;
}

export default function ProductRequirements({
  locale,
  values,
  onFieldChange,
}: ProductRequirementsProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
  const { products } = useProducts(featuredProducts);
  const inputClassName = `
    mt-2 min-h-12 w-full
    rounded-lg border border-brand-light-gray
    bg-brand-off-white
    px-4 py-3
    text-sm text-brand-graphite
    outline-none transition-colors
    focus:border-brand-copper
    focus:ring-2 focus:ring-brand-copper/10
  `;

  return (
    <fieldset>
      <legend
        className="
          text-lg font-bold
          text-brand-navy
          sm:text-xl
        "
      >
        {t("quotePage.productSection")}
      </legend>

      <p className="mt-2 text-sm leading-7 text-brand-graphite">
        {t("quotePage.productSectionDescription")}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Product Selection */}
        <div className="sm:col-span-2">
          <label
            htmlFor="quote-product"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.product")} *
          </label>

          <select
            id="quote-product"
            name="productSlug"
            required
            value={values.productSlug}
            onChange={(event) =>
              onFieldChange("productSlug", event.target.value)
            }
            className={inputClassName}
          >
            <option value="">{t("quotePage.fields.productPlaceholder")}</option>

            {products.map((product) => (
              <option key={product.slug} value={product.slug}>
                {t(product.titleKey)}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div>
          <label
            htmlFor="quote-quantity"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.quantity")}

            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <input
            id="quote-quantity"
            name="quantity"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            dir="ltr"
            value={values.quantity}
            onChange={(event) => onFieldChange("quantity", event.target.value)}
            placeholder={t("quotePage.fields.quantityPlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Request Type */}
        <div>
          <label
            htmlFor="quote-request-type"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.requestType")} *
          </label>

          <select
            id="quote-request-type"
            name="requestType"
            required
            value={values.requestType}
            onChange={(event) =>
              onFieldChange("requestType", event.target.value)
            }
            className={inputClassName}
          >
            <option value="">
              {t("quotePage.fields.requestTypePlaceholder")}
            </option>

            <option value="quotation">
              {t("quotePage.requestTypes.quotation")}
            </option>

            <option value="technicalConsultation">
              {t("quotePage.requestTypes.technicalConsultation")}
            </option>

            <option value="productAvailability">
              {t("quotePage.requestTypes.productAvailability")}
            </option>

            <option value="other">{t("quotePage.requestTypes.other")}</option>
          </select>
        </div>
      </div>
    </fieldset>
  );
}
