import type { QuoteRequestRepository } from "./quote-request.repository";

import { DemoQuoteRequestRepository } from "./demo-quote-request.repository";
import { ApiQuoteRequestRepository } from "./api-quote-request.repository";

const dataMode = import.meta.env.VITE_DATA_MODE ?? "demo";

function createQuoteRequestRepository(): QuoteRequestRepository {
  switch (dataMode) {
    case "demo":
      return new DemoQuoteRequestRepository();

    case "api":
      return new ApiQuoteRequestRepository();

    default:
      throw new Error(`Unsupported data mode: ${dataMode}`);
  }
}

const quoteRequestRepository = createQuoteRequestRepository();

export function getQuoteRequestRepository(): QuoteRequestRepository {
  return quoteRequestRepository;
}
export function isDemoQuoteRequestMode(): boolean {
  return dataMode === "demo";
}
