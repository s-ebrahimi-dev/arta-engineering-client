import type { ContactInquiryRepository } from "./contact-inquiry.repository";

import { DemoContactInquiryRepository } from "./demo-contact-inquiry.repository";

import { ApiContactInquiryRepository } from "./api-contact-inquiry.repository";

const dataMode = import.meta.env.VITE_DATA_MODE ?? "demo";

function createContactInquiryRepository(): ContactInquiryRepository {
  switch (dataMode) {
    case "demo":
      return new DemoContactInquiryRepository();

    case "api":
      return new ApiContactInquiryRepository();

    default:
      throw new Error(`Unsupported data mode: ${dataMode}`);
  }
}

const contactInquiryRepository = createContactInquiryRepository();

export function getContactInquiryRepository(): ContactInquiryRepository {
  return contactInquiryRepository;
}

export function isDemoContactInquiryMode(): boolean {
  return dataMode === "demo";
}
