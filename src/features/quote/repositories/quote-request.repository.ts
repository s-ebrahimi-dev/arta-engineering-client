import type {
  CreateQuoteRequestInput,
  QuoteSubmissionResult,
} from "../types";

export interface QuoteRequestRepository {
  create(
    input: CreateQuoteRequestInput,
  ): Promise<QuoteSubmissionResult>;
}