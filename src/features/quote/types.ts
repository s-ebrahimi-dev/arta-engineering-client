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