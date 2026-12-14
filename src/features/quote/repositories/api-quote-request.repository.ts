import type { CreateQuoteRequestInput, QuoteSubmissionResult } from "../types";

import type { CreateQuoteRequestResponseDto } from "../dto/quote-request-response.dto";

import type { QuoteRequestRepository } from "./quote-request.repository";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

export class ApiQuoteRequestRepository implements QuoteRequestRepository {
  async create(input: CreateQuoteRequestInput): Promise<QuoteSubmissionResult> {
    const formData = new FormData();

    formData.append("firstName", input.firstName);
    formData.append("lastName", input.lastName);
    formData.append("email", input.email);
    formData.append("productSlug", input.productSlug);
    formData.append("requestType", input.requestType);
    formData.append("locale", input.locale);

    if (input.phone) {
      formData.append("phone", input.phone);
    }

    if (input.companyName) {
      formData.append("companyName", input.companyName);
    }

    if (input.country) {
      formData.append("country", input.country);
    }

    if (input.jobTitle) {
      formData.append("jobTitle", input.jobTitle);
    }

    if (input.quantity !== null) {
      formData.append("quantity", String(input.quantity));
    }

    if (input.technicalRequirements) {
      formData.append("technicalRequirements", input.technicalRequirements);
    }

    if (input.attachment) {
      formData.append("attachment", input.attachment);
    }

    const response = await fetch(`${API_BASE_URL}/api/quote-requests`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Failed to submit quote request (${response.status}).`);
    }

    const result = (await response.json()) as CreateQuoteRequestResponseDto;

    return result.data;
  }
}
