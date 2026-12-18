// Contact Inquiry Status
export type ContactInquiryStatus =
  | "RECEIVED"
  | "UNDER_REVIEW"
  | "REPLIED"
  | "CLOSED";

// Track Contact Inquiry Input
export interface TrackContactInquiryInput {
  trackingCode: string;
  email: string;
}

// Contact Inquiry Status History
export interface ContactInquiryStatusHistoryItem {
  status: ContactInquiryStatus;
  createdAt: string;
}

// Contact Inquiry Tracking Result
export interface ContactInquiryTrackingResult {
  trackingCode: string;
  status: ContactInquiryStatus;
  createdAt: string;
  updatedAt: string;
  statusHistory: ContactInquiryStatusHistoryItem[];
}
// Contact Inquiry Submission Input
export interface CreateContactInquiryInput {
  idempotencyKey: string;
  fullName: string;
  email: string;
  companyName: string | null;
  subject: string;
  message: string;
  locale: "fa" | "en";
}

// Contact Inquiry Submission Data
export interface ContactInquirySubmissionData {
  trackingCode: string;
  status: ContactInquiryStatus;
  createdAt: string;
}

// Contact Inquiry Submission Result
export type ContactInquirySubmissionResult =
  | {
      mode: "demo";
    }
  | {
      mode: "api";
      data: ContactInquirySubmissionData;
    };

// Contact Inquiry Tracking Operation Result
export type ContactInquiryTrackingOperationResult =
  | {
      mode: "demo";
    }
  | {
      mode: "api";
      data: ContactInquiryTrackingResult;
    };

// Admin Action Target Status
export type ContactInquiryAdminActionTargetStatus = Exclude<
  ContactInquiryStatus,
  "RECEIVED"
>;

// Admin Action Input
export interface ContactInquiryAdminActionInput {
  trackingCode: string;
  token: string;
}

// Admin Action Preview Data
export interface ContactInquiryAdminActionPreviewData {
  trackingCode: string;
  customerName: string;
  subject: string;
  currentStatus: ContactInquiryStatus;
  allowedStatuses: ContactInquiryAdminActionTargetStatus[];
}

// Admin Action Preview Result
export type ContactInquiryAdminActionPreviewResult =
  | {
      mode: "demo";
    }
  | {
      mode: "api";
      data: ContactInquiryAdminActionPreviewData;
    };

// Admin Action Update Input
export interface UpdateContactInquiryAdminActionInput extends ContactInquiryAdminActionInput {
  status: ContactInquiryAdminActionTargetStatus;
}

// Admin Action Update Data
export interface ContactInquiryAdminActionUpdateData {
  trackingCode: string;
  status: ContactInquiryAdminActionTargetStatus;
}

// Admin Action Update Result
export type ContactInquiryAdminActionUpdateResult =
  | {
      mode: "demo";
    }
  | {
      mode: "api";
      data: ContactInquiryAdminActionUpdateData;
    };
