import { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import ContactInformation from "./ContactInformation";
import CompanyInformation from "./CompanyInformation";
import QuoteToast from "./QuoteToast";
import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
} from "../../features/quote/types";
import { useSearchParams } from "react-router";

import { featuredProducts } from "../../features/products/data/featured-products";
import { useProducts } from "../../features/products/hooks/use-products";
import ProductRequirements from "./ProductRequirements";
import TechnicalRequirements from "./TechnicalRequirements";
import type { SubmitEvent } from "react";
import { getQuoteRequestRepository } from "../../features/quote/repositories/quote-request-repository.factory";

import type { CreateQuoteRequestInput } from "../../features/quote/types";
import { isDemoQuoteRequestMode } from "../../features/quote/repositories/quote-request-repository.factory";
import {
  validateQuoteForm,
  type QuoteValidationErrorCode,
} from "../../features/quote/validation";
const validationFieldIds: Record<QuoteValidationErrorCode, string> = {
  firstNameRequired: "quote-first-name",
  lastNameRequired: "quote-last-name",
  emailRequired: "quote-email",
  emailInvalid: "quote-email",
  productRequired: "quote-product",
  requestTypeRequired: "quote-request-type",
  quantityInvalid: "quote-quantity",
};
interface QuoteFormProps {
  locale: string;
}

const initialFormData: QuoteFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",

  companyName: "",
  country: "",
  jobTitle: "",

  productSlug: "",
  quantity: "",
  requestType: "",
  technicalRequirements: "",
  attachment: null,
};
const quoteRequestRepository = getQuoteRequestRepository();
export default function QuoteForm({ locale }: QuoteFormProps) {
  const currentLocale = locale === "en" ? "en" : "fa";

  const { t } = useTranslation("common", {
    lng: currentLocale,
  });
  const { products } = useProducts(featuredProducts);
  const [searchParams] = useSearchParams();

  const requestedProduct = searchParams.get("product") ?? "";

  const validProductSlug = products.some(
    (product) => product.slug === requestedProduct,
  )
    ? requestedProduct
    : "";
  const [toast, setToast] = useState<{
    type: "error" | "success";
    title: string;
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    ...initialFormData,
    productSlug: validProductSlug,
  }));
  const [validationErrors, setValidationErrors] = useState<
    QuoteValidationErrorCode[]
  >([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast Auto Dismiss
  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => {
      setToast(null);
    }, 5500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toast]);
  const handleFieldChange: QuoteFieldChangeHandler = (field, value) => {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    setValidationErrors([]);
    setToast(null);
  };
  const handleAttachmentChange = (file: File | null) => {
    setFormData((previousData) => ({
      ...previousData,
      attachment: file,
    }));

    setValidationErrors([]);
    setToast(null);
  };
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const errors = validateQuoteForm(formData);

    setValidationErrors(errors);

    if (errors.length > 0) {
      setToast({
        type: "error",
        title: t("quotePage.validationErrorToastTitle"),
        message: t("quotePage.validationErrorToast"),
      });

      return;
    }

    if (!formData.requestType) return;

    setIsSubmitting(true);

    try {
      const input: CreateQuoteRequestInput = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,

        companyName: formData.companyName.trim() || null,
        country: formData.country.trim() || null,
        jobTitle: formData.jobTitle.trim() || null,

        productSlug: formData.productSlug,
        quantity: formData.quantity.trim() ? Number(formData.quantity) : null,

        requestType: formData.requestType,
        technicalRequirements: formData.technicalRequirements.trim() || null,

        locale: currentLocale,
        attachment: formData.attachment,
      };

      const result = await quoteRequestRepository.create(input);

      const successMessageKey = isDemoQuoteRequestMode()
        ? "quotePage.demoSubmissionSuccess"
        : "quotePage.submissionSuccess";

      setToast({
        type: "success",
        title: t("quotePage.submissionSuccessTitle"),
        message: t(successMessageKey, {
          referenceCode: result.referenceCode,
        }),
      });
    } catch {
      setToast({
        type: "error",
        title: t("quotePage.submissionErrorTitle"),
        message: t("quotePage.submissionError"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleValidationErrorClick = (error: QuoteValidationErrorCode) => {
    const fieldId = validationFieldIds[error];

    document.getElementById(fieldId)?.focus();
  };
  return (
    <section
      aria-labelledby="quote-form-title"
      className="
        bg-brand-off-white
        py-12 sm:py-16 lg:py-20
      "
    >
      {toast && (
        <QuoteToast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          closeLabel={t("quotePage.dismissNotification")}
          onClose={() => setToast(null)}
        />
      )}
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="
    rounded-2xl
    border border-brand-light-gray
    bg-white
    p-6
    shadow-sm
    sm:p-8 lg:p-10
  "
        >
          {/* Form Heading */}
          <div>
            <h2
              id="quote-form-title"
              className="
                text-2xl font-bold
                text-brand-navy
                sm:text-3xl
              "
            >
              {t("quotePage.formTitle")}
            </h2>

            <p className="mt-3 text-sm leading-7 text-brand-graphite">
              {t("quotePage.formDescription")}
            </p>

            <p className="mt-3 text-xs text-brand-graphite/70">
              {t("quotePage.requiredNote")}
            </p>
          </div>
          {/* Validation Errors */}
          {validationErrors.length > 0 && (
            <div
              role="alert"
              className="
      mt-6 rounded-lg
      border border-red-200
      bg-red-50
      p-4
    "
            >
              <p className="text-sm font-semibold text-red-700">
                {t("quotePage.validationErrorTitle")}
              </p>

              <ul
                className="
        mt-3 list-inside
        list-disc space-y-2
        text-sm leading-6
        text-red-600
      "
              >
                {validationErrors.map((error) => (
                  <li key={error}>
                    <button
                      type="button"
                      onClick={() => handleValidationErrorClick(error)}
                      className="
        cursor-pointer
        text-start
        underline decoration-red-300
        underline-offset-2
        transition-colors
        hover:text-red-800
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-red-600
      "
                    >
                      {t(`quotePage.validation.${error}`)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Form Sections */}
          <div className="mt-10 space-y-10">
            <ContactInformation
              locale={currentLocale}
              values={{
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
              }}
              onFieldChange={handleFieldChange}
            />

            <div className="border-t border-brand-light-gray" />

            <CompanyInformation
              locale={currentLocale}
              values={{
                companyName: formData.companyName,
                country: formData.country,
                jobTitle: formData.jobTitle,
              }}
              onFieldChange={handleFieldChange}
            />
            <div className="border-t border-brand-light-gray" />

            <ProductRequirements
              locale={currentLocale}
              values={{
                productSlug: formData.productSlug,
                quantity: formData.quantity,
                requestType: formData.requestType,
              }}
              onFieldChange={handleFieldChange}
            />
            <div className="border-t border-brand-light-gray" />

            <TechnicalRequirements
              locale={currentLocale}
              values={{
                technicalRequirements: formData.technicalRequirements,
              }}
              attachment={formData.attachment}
              onFieldChange={handleFieldChange}
              onAttachmentChange={handleAttachmentChange}
            />
          </div>
          {/* Submit Button */}
          <div
            className="
    mt-10 flex justify-end
    border-t border-brand-light-gray
    pt-7
  "
          >
            <button
              type="submit"
              disabled={isSubmitting}
              className="
    inline-flex min-h-12
    w-full sm:w-auto
    items-center justify-center
    rounded-lg
    bg-brand-copper
    px-7 py-3
    text-sm font-semibold
    text-white
    transition-colors
    hover:bg-brand-navy
    disabled:cursor-not-allowed
    disabled:opacity-60
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-brand-copper
  "
            >
              {isSubmitting
                ? t("quotePage.submittingButton")
                : t("quotePage.submitButton")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
