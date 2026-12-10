import { useTranslation } from "react-i18next";

import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";

interface ContactInformationProps {
  locale: string;

  values: Pick<QuoteFormData, "firstName" | "lastName" | "email" | "phone">;

  onFieldChange: QuoteFieldChangeHandler;
}

export default function ContactInformation({
  locale,
  values,
  onFieldChange,
}: ContactInformationProps) {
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
        {t("quotePage.contactSection")}
      </legend>

      <p className="mt-2 text-sm leading-7 text-brand-graphite">
        {t("quotePage.contactSectionDescription")}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* First Name */}
        <div>
          <label
            htmlFor="quote-first-name"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.firstName")} *
          </label>

          <input
            id="quote-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            dir="auto"
            required
            value={values.firstName}
            onChange={(event) => onFieldChange("firstName", event.target.value)}
            placeholder={t("quotePage.fields.firstNamePlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Last Name */}
        <div>
          <label
            htmlFor="quote-last-name"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.lastName")} *
          </label>

          <input
            id="quote-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            dir="auto"
            required
            value={values.lastName}
            onChange={(event) => onFieldChange("lastName", event.target.value)}
            placeholder={t("quotePage.fields.lastNamePlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="quote-email"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.email")} *
          </label>

          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            required
            value={values.email}
            onChange={(event) => onFieldChange("email", event.target.value)}
            placeholder={t("quotePage.fields.emailPlaceholder")}
            className={inputClassName}
          />
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="quote-phone"
            className="text-sm font-medium text-brand-navy"
          >
            {t("quotePage.fields.phone")}
            <span className="ms-1 text-xs text-brand-graphite/60">
              ({t("quotePage.optional")})
            </span>
          </label>

          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            value={values.phone}
            onChange={(event) => onFieldChange("phone", event.target.value)}
            placeholder={t("quotePage.fields.phonePlaceholder")}
            className={inputClassName}
          />
        </div>
      </div>
    </fieldset>
  );
}
