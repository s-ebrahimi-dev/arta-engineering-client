import { useTranslation } from "react-i18next";

import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";

interface CompanyInformationProps {
  locale: string;

  values: Pick<QuoteFormData, "companyName" | "country" | "jobTitle">;

  onFieldChange: QuoteFieldChangeHandler;
}

export default function CompanyInformation({
  locale,
  values,
  onFieldChange,
}: CompanyInformationProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });

  const inputClassName = `
    mt-2 min-h-12 w-full
    rounded-lg border border-brand-light-gray
    bg-brand-off-white
    px-4 py-3
    text-sm text-brand-graphite
    outline-none transition-colors
    placeholder:text-brand-graphite/50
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
        {t("quotePage.companySection")}
      </legend>

      <p className="mt-2 text-sm leading-7 text-brand-graphite">
        {t("quotePage.companySectionDescription")}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Company Name */}
        <div>
          <label
            htmlFor="quote-company"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.companyName")}
            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <input
            id="quote-company"
            name="companyName"
            type="text"
            autoComplete="organization"
            dir="auto"
            value={values.companyName}
            onChange={(event) =>
              onFieldChange("companyName", event.target.value)
            }
            placeholder={t("quotePage.fields.companyNamePlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Country */}
        <div>
          <label
            htmlFor="quote-country"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.country")}
            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <input
            id="quote-country"
            name="country"
            type="text"
            autoComplete="country-name"
            dir="auto"
            value={values.country}
            onChange={(event) => onFieldChange("country", event.target.value)}
            placeholder={t("quotePage.fields.countryPlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Job Title */}
        <div className="sm:col-span-2">
          <label
            htmlFor="quote-job-title"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.jobTitle")}
            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <input
            id="quote-job-title"
            name="jobTitle"
            type="text"
            autoComplete="organization-title"
            dir="auto"
            value={values.jobTitle}
            onChange={(event) => onFieldChange("jobTitle", event.target.value)}
            placeholder={t("quotePage.fields.jobTitlePlaceholder")}
            className={inputClassName}
          />
        </div>
      </div>
    </fieldset>
  );
}
