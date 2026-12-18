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

import type { ContactInquirySubmissionResponseDto } from "../dto/contact-inquiry-submission.dto";

import type { ContactInquiryRepository } from "./contact-inquiry.repository";

import {
  trackContactInquiry,
  previewContactInquiryAdminAction,
  updateContactInquiryStatusFromAdminAction,
  ContactInquiryApiError,
} from "../api/contact-inquiry.api";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export class ApiContactInquiryRepository implements ContactInquiryRepository {
  // Create Contact Inquiry
  async create(
    input: CreateContactInquiryInput,
  ): Promise<ContactInquirySubmissionResult> {
    const response = await fetch(`${API_BASE_URL}/api/contact-inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });

    const result = (await response.json().catch(() => null)) as
      | ContactInquirySubmissionResponseDto
      | { error?: { code?: string } }
      | null;

    if (!response.ok) {
      const errorCode =
        result && "error" in result
          ? (result.error?.code ?? "UNKNOWN_ERROR")
          : "UNKNOWN_ERROR";

      throw new ContactInquiryApiError(response.status, errorCode);
    }

    if (!result || !("data" in result) || !result.data) {
      throw new ContactInquiryApiError(response.status, "INVALID_RESPONSE");
    }

    return {
      mode: "api",
      data: result.data,
    };
  }

  // Track Contact Inquiry
  async track(
    input: TrackContactInquiryInput,
  ): Promise<ContactInquiryTrackingOperationResult> {
    const result = await trackContactInquiry(input);

    return {
      mode: "api",
      data: result,
    };
  }
  // Preview Contact Inquiry Admin Action
  async previewAdminAction(
    input: ContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionPreviewResult> {
    const result = await previewContactInquiryAdminAction(input);

    return {
      mode: "api",
      data: result,
    };
  }

  // Update Contact Inquiry Status
  async updateStatusFromAdminAction(
    input: UpdateContactInquiryAdminActionInput,
  ): Promise<ContactInquiryAdminActionUpdateResult> {
    const result = await updateContactInquiryStatusFromAdminAction(input);

    return {
      mode: "api",
      data: result,
    };
  }
}
