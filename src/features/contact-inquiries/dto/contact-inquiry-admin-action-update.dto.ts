import type { ContactInquiryAdminActionTargetStatus } from "../types";

export interface ContactInquiryAdminActionUpdateResponseDto {
  data: {
    trackingCode: string;
    status: ContactInquiryAdminActionTargetStatus;
  };
}
