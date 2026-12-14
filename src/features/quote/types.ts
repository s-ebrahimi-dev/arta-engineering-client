// Quote Request Type
export type QuoteRequestType =
  | 'quotation'
  | 'technicalConsultation'
  | 'productAvailability'
  | 'other'

// Quote Request Form Data
export interface QuoteFormData {
  // Contact Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;

  // Company Information
  companyName: string;
  country: string;
  jobTitle: string;

  // Product Requirements
  productSlug: string;
  quantity: string;
    requestType: QuoteRequestType | '';
    // Technical Requirements
technicalRequirements: string;
attachment: File | null;
}

// Fields that can be updated by form components
export type QuoteField = Exclude<
  keyof QuoteFormData,
  'attachment'
>;

// Shared field change handler
export type QuoteFieldChangeHandler = (
  field: QuoteField,
  value: string,
) => void;
// Quote Request Locale
export type QuoteRequestLocale = "fa" | "en";

// Quote Request Status
export type QuoteRequestStatus =
  | "NEW"
  | "UNDER_REVIEW"
  | "QUOTED"
  | "CLOSED";

// Normalized Quote Submission Input
export interface CreateQuoteRequestInput {
  firstName: string;
  lastName: string;
  email: string;

  phone: string | null;

  companyName: string | null;
  country: string | null;
  jobTitle: string | null;

  productSlug: string;
  quantity: number | null;

  requestType: QuoteRequestType;

  technicalRequirements: string | null;

  locale: QuoteRequestLocale;

  attachment: File | null;
}

// Quote Submission Result
export interface QuoteSubmissionResult {
  id: string;
  referenceCode: string;
  status: QuoteRequestStatus;
  createdAt: string;
}