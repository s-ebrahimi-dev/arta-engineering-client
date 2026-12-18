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
import type { ContactInquiryRepository } from "./contact-inquiry.repository";

export class DemoContactInquiryRepository implements ContactInquiryRepository {
  async create(
    _input: CreateContactInquiryInput,
  ): Promise<ContactInquirySubmissionResult> {
    return {
      mode: "demo",
    };
  }

  async track(
    _input: TrackContactInquiryInput,
  ): Promise<ContactInquiryTrackingOperationResult> {
    return {
      mode: "demo",
    };
  }
  // Preview Contact Inquiry Admin Action
  async previewAdminAction(
    _input: ContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionPreviewResult> {
    return {
      mode: "demo",
    };
  }

  // Update Contact Inquiry Status
  async updateStatusFromAdminAction(
    _input: UpdateContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionUpdateResult> {
    return {
      mode: "demo",
    };
  }
}
