import { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import ContactInformation from "./ContactInformation";
import CompanyInformation from "./CompanyInformation";
import StatusToast from "../shared/StatusToast";
import type {
  QuoteFormData,
  QuoteFieldChangeHandler,
  QuoteSubmissionResult,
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
  const [submissionResult, setSubmissionResult] =
    useState<QuoteSubmissionResult | null>(null);
  const [copyStatus, setCopyStatus] = useState<
    "copied" | "error" | "fading" | null
  >(null);
  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    ...initialFormData,
    productSlug: validProductSlug,
  }));
  const [validationErrors, setValidationErrors] = useState<
    QuoteValidationErrorCode[]
  >([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasAttachmentValidationError, setHasAttachmentValidationError] =
    useState(false);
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
  // Copy Feedback Auto Dismiss
  useEffect(() => {
    if (copyStatus === "copied") {
      const timeoutId = window.setTimeout(() => {
        setCopyStatus("fading");
      }, 2500);

      return () => {
        window.clearTimeout(timeoutId);
      };
    }

    if (copyStatus === "fading") {
      const timeoutId = window.setTimeout(() => {
        setCopyStatus(null);
      }, 500);

      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [copyStatus]);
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
  const handleCopyReferenceCode = async () => {
    if (!submissionResult) return;

    try {
      await navigator.clipboard.writeText(submissionResult.referenceCode);

      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };
  const handleNewRequest = () => {
    setSubmissionResult(null);
    setCopyStatus(null);

    setFormData({
      ...initialFormData,
      productSlug: validProductSlug,
    });
    setHasAttachmentValidationError(false);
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
    if (hasAttachmentValidationError) {
      document.getElementById("quote-attachment")?.focus();
      return;
    }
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
      setSubmissionResult(result);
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
      aria-labelledby={
        submissionResult ? "quote-confirmation-title" : "quote-form-title"
      }
      className="
        bg-brand-off-white
        py-12 sm:py-16 lg:py-20
      "
    >
      {toast && (
        <StatusToast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          closeLabel={t("quotePage.dismissNotification")}
          onClose={() => setToast(null)}
        />
      )}
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        {submissionResult ? (
          <section
            aria-labelledby="quote-confirmation-title"
            role="status"
            aria-live="polite"
            className="
      rounded-2xl
      border border-brand-light-gray
      bg-white
      p-6
      shadow-sm
      sm:p-8 lg:p-10
    "
          >
            <div className="mx-auto max-w-2xl text-center">
              {/* Success Icon */}
              <div
                aria-hidden="true"
                className="
          mx-auto flex size-16
          items-center justify-center
          rounded-full
          bg-green-50
          text-3xl font-bold
          text-green-600
        "
              >
                ✓
              </div>

              {/* Confirmation Heading */}
              <h2
                id="quote-confirmation-title"
                className="
          mt-6 text-2xl font-bold
          text-brand-navy
          sm:text-3xl
        "
              >
                {t(
                  isDemoQuoteRequestMode()
                    ? "quotePage.confirmation.demoTitle"
                    : "quotePage.confirmation.title",
                )}
              </h2>

              {/* Confirmation Description */}
              <p className="mt-4 text-sm leading-7 text-brand-graphite">
                {t(
                  isDemoQuoteRequestMode()
                    ? "quotePage.confirmation.demoDescription"
                    : "quotePage.confirmation.description",
                )}
              </p>

              {/* Reference Code */}
              <div
                className="
          mt-8 rounded-xl
          border border-brand-light-gray
          bg-brand-off-white
          p-5 sm:p-6
        "
              >
                <p className="text-sm font-medium text-brand-graphite">
                  {t("quotePage.confirmation.referenceCodeLabel")}
                </p>

                <code
                  className="
            mt-3 block
            break-all
            text-xl font-bold
            tracking-wide
            text-brand-navy
            sm:text-2xl
          "
                >
                  {submissionResult.referenceCode}
                </code>

                {/* Copy Button and Feedback */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyReferenceCode}
                    className="
      inline-flex min-h-11
      items-center justify-center
      rounded-lg
      border border-brand-copper
      px-5 py-2
      text-sm font-semibold
      text-brand-copper
      transition-colors
      hover:bg-brand-copper
      hover:text-white
      focus-visible:outline-2
      focus-visible:outline-offset-4
      focus-visible:outline-brand-copper
    "
                  >
                    {t("quotePage.confirmation.copyButton")}
                  </button>

                  {/* Successful Copy Feedback */}
                  {(copyStatus === "copied" || copyStatus === "fading") && (
                    <div
                      role="status"
                      className={`
        inline-flex items-center gap-2
        text-sm font-medium
        text-green-600
        transition-opacity duration-500
        ${copyStatus === "copied" ? "opacity-100" : "opacity-0"}
      `}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-5 shrink-0"
                      >
                        <path d="M5 12.5 9.2 16.5 19 7" />
                      </svg>

                      <span>{t("quotePage.confirmation.copiedMessage")}</span>
                    </div>
                  )}
                </div>

                {/* Copy Error Feedback */}
                {copyStatus === "error" && (
                  <p role="alert" className="mt-3 text-sm text-red-600">
                    {t("quotePage.confirmation.copyErrorMessage")}
                  </p>
                )}
              </div>

              {/* New Request Button */}
              <button
                type="button"
                onClick={handleNewRequest}
                className="
          mt-8 inline-flex
          min-h-12 items-center justify-center
          rounded-lg
          bg-brand-copper
          px-7 py-3
          text-sm font-semibold
          text-white
          transition-colors
          hover:bg-brand-navy
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-brand-copper
        "
              >
                {t("quotePage.confirmation.newRequestButton")}
              </button>
            </div>
          </section>
        ) : (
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
                products={products}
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
                onAttachmentValidationErrorChange={
                  setHasAttachmentValidationError
                }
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
        )}
      </div>
    </section>
  );
}
