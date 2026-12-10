import type { QuoteFormData } from "./types";

export type QuoteValidationErrorCode =
  | "firstNameRequired"
  | "lastNameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "productRequired"
  | "requestTypeRequired"
  | "quantityInvalid";

export function validateQuoteForm(
  data: QuoteFormData,
): QuoteValidationErrorCode[] {
  const errors: QuoteValidationErrorCode[] = [];

  // Contact Information
  if (!data.firstName.trim()) {
    errors.push("firstNameRequired");
  }

  if (!data.lastName.trim()) {
    errors.push("lastNameRequired");
  }

  if (!data.email.trim()) {
    errors.push("emailRequired");
  } else {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(data.email.trim())) {
      errors.push("emailInvalid");
    }
  }

  // Product Requirements
  if (!data.productSlug) {
    errors.push("productRequired");
  }

  if (!data.requestType) {
    errors.push("requestTypeRequired");
  }

  // Quantity (Optional)
  if (data.quantity.trim()) {
    const quantity = Number(data.quantity);

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      errors.push("quantityInvalid");
    }
  }

  return errors;
}
