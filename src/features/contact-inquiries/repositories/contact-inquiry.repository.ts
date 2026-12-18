import type {
  CreateContactInquiryInput,
  ContactInquirySubmissionResult,
  TrackContactInquiryInput,
  ContactInquiryTrackingOperationResult,
  ContactInquiryAdminActionInput,
  ContactInquiryAdminActionPreviewResult,
  UpdateContactInquiryAdminActionInput,
  ContactInquiryAdminActionUpdateResult,
} from "../types";

export interface ContactInquiryRepository {
  // Create Contact Inquiry
  create(
    input: CreateContactInquiryInput,
  ): Promise<ContactInquirySubmissionResult>;

  // Track Contact Inquiry
  track(
    input: TrackContactInquiryInput,
  ): Promise<ContactInquiryTrackingOperationResult>;

  // Preview Admin Action
  previewAdminAction(
    input: ContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionPreviewResult>;

  // Update Contact Inquiry Status
  updateStatusFromAdminAction(
    input: UpdateContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionUpdateResult>;
}
