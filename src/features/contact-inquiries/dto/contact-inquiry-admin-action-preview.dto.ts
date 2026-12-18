import type {
  ContactInquiryStatus,
  ContactInquiryAdminActionTargetStatus,
} from "../types";

export interface ContactInquiryAdminActionPreviewResponseDto {
  data: {
    trackingCode: string;
    customerName: string;
    subject: string;
    currentStatus: ContactInquiryStatus;
    allowedStatuses: ContactInquiryAdminActionTargetStatus[];
  };
}