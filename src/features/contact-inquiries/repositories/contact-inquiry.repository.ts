import type {
  CreateContactInquiryInput,
  ContactInquirySubmissionResult,
  TrackContactInquiryInput,
  ContactInquiryTrackingOperationResult,
} from "../types";

export interface ContactInquiryRepository {
  create(
    input: CreateContactInquiryInput,
  ): Promise<ContactInquirySubmissionResult>;

  track(
    input: TrackContactInquiryInput,
  ): Promise<ContactInquiryTrackingOperationResult>;
}
