import { openDemoDatabase } from "../../storage/demo-database";
import { featuredProducts } from "../../products/data/featured-products";

import type { CreateQuoteRequestInput, QuoteSubmissionResult } from "../types";

import type { QuoteRequestRepository } from "./quote-request.repository";

import type {
  AdminQuoteRequestType,
  AdminQuoteRequestAttachment,
  AdminQuoteRequestStatusHistoryItem,
  ApiProductCategory,
} from "../../admin/quote-requests/admin-quote-request.types";

const QUOTE_REQUEST_STORE = "quoteRequests";

const PRODUCT_CATEGORY_MAP = {
  pumps: "PUMPS",
  valves: "VALVES",
  instrumentation: "INSTRUMENTATION",
  electricalEquipment: "ELECTRICAL_EQUIPMENT",
} satisfies Record<
  (typeof featuredProducts)[number]["category"],
  ApiProductCategory
>;

const REQUEST_TYPE_MAP = {
  quotation: "QUOTATION",
  technicalConsultation: "TECHNICAL_CONSULTATION",
  productAvailability: "PRODUCT_AVAILABILITY",
  other: "OTHER",
} satisfies Record<
  CreateQuoteRequestInput["requestType"],
  AdminQuoteRequestType
>;

interface DemoQuoteRequestAttachment extends AdminQuoteRequestAttachment {
  file: File;
}

interface DemoQuoteRequestRecord
  extends
    Omit<CreateQuoteRequestInput, "requestType" | "attachment">,
    QuoteSubmissionResult {
  requestType: AdminQuoteRequestType;
  productCategory: ApiProductCategory;
  updatedAt: string;
  attachments: DemoQuoteRequestAttachment[];
  statusHistory: AdminQuoteRequestStatusHistoryItem[];
}

export class DemoQuoteRequestRepository implements QuoteRequestRepository {
  async create(input: CreateQuoteRequestInput): Promise<QuoteSubmissionResult> {
    const product = featuredProducts.find(
      (item) => item.slug === input.productSlug,
    );

    if (!product) {
      throw new Error("Invalid product selected.");
    }

    const database = await openDemoDatabase();

    return new Promise((resolve, reject) => {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();

      const result: QuoteSubmissionResult = {
        id,
        referenceCode: `DEMO-${new Date().getFullYear()}-${id.slice(0, 8).toUpperCase()}`,
        status: "NEW",
        createdAt,
      };

      try {
        const transaction = database.transaction(
          QUOTE_REQUEST_STORE,
          "readwrite",
        );

        const store = transaction.objectStore(QUOTE_REQUEST_STORE);

        const attachments: DemoQuoteRequestAttachment[] = input.attachment
          ? [
              {
                id: crypto.randomUUID(),
                originalFilename: input.attachment.name,
                mimeType: input.attachment.type || "application/octet-stream",
                fileSize: String(input.attachment.size),
                createdAt,
                file: input.attachment,
              },
            ]
          : [];

        const { attachment, requestType, ...submissionData } = input;

        const record: DemoQuoteRequestRecord = {
          ...submissionData,
          ...result,

          requestType: REQUEST_TYPE_MAP[requestType],
          productCategory: PRODUCT_CATEGORY_MAP[product.category],

          updatedAt: createdAt,

          attachments,

          statusHistory: [
            {
              id: crypto.randomUUID(),
              fromStatus: null,
              toStatus: "NEW",
              source: "SYSTEM",
              createdAt,
              adminEmail: null,
            },
          ],
        };

        store.add(record);

        transaction.oncomplete = () => {
          database.close();
          resolve(result);
        };

        transaction.onerror = () => {
          database.close();

          reject(
            transaction.error ?? new Error("Failed to save quote request."),
          );
        };

        transaction.onabort = () => {
          database.close();

          reject(
            transaction.error ??
              new Error("Quote request transaction was aborted."),
          );
        };
      } catch (error) {
        database.close();
        reject(error);
      }
    });
  }
}
