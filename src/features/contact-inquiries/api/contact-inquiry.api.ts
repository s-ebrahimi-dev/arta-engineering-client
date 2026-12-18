import type {
  TrackContactInquiryInput,
  ContactInquiryTrackingResult,
  ContactInquiryAdminActionInput,
  ContactInquiryAdminActionPreviewData,
  UpdateContactInquiryAdminActionInput,
  ContactInquiryAdminActionUpdateData,
} from "../types";

import type { ContactInquiryTrackingResponseDto } from "../dto/contact-inquiry-tracking.dto";
import type { ContactInquiryAdminActionPreviewResponseDto } from "../dto/contact-inquiry-admin-action-preview.dto";

import type { ContactInquiryAdminActionUpdateResponseDto } from "../dto/contact-inquiry-admin-action-update.dto";
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export class ContactInquiryApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string) {
    super(code);

    this.name = "ContactInquiryApiError";

    this.status = status;
    this.code = code;
  }
}

export async function trackContactInquiry(
  input: TrackContactInquiryInput,
): Promise<ContactInquiryTrackingResult> {
  const response = await fetch(`${API_BASE_URL}/api/contact-inquiries/track`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      trackingCode: input.trackingCode.trim().toUpperCase(),
      email: input.email.trim().toLowerCase(),
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | ContactInquiryTrackingResponseDto
    | {
        error?: {
          code?: string;
        };
      }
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

  return result.data;
}
// Preview Contact Inquiry Admin Action
export async function previewContactInquiryAdminAction(
  input: ContactInquiryAdminActionInput,
): Promise<ContactInquiryAdminActionPreviewData> {
  const response = await fetch(
    `${API_BASE_URL}/api/contact-inquiries/admin-action/preview`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        trackingCode: input.trackingCode.trim().toUpperCase(),
        token: input.token,
      }),
    },
  );

  const result = (await response.json().catch(() => null)) as
    | ContactInquiryAdminActionPreviewResponseDto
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

  return result.data;
}

// Update Contact Inquiry Status from Admin Action
export async function updateContactInquiryStatusFromAdminAction(
  input: UpdateContactInquiryAdminActionInput,
): Promise<ContactInquiryAdminActionUpdateData> {
  const response = await fetch(
    `${API_BASE_URL}/api/contact-inquiries/admin-action`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        trackingCode: input.trackingCode.trim().toUpperCase(),
        token: input.token,
        status: input.status,
      }),
    },
  );

  const result = (await response.json().catch(() => null)) as
    | ContactInquiryAdminActionUpdateResponseDto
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

  return result.data;
}
