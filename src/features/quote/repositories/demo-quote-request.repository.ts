import { openDemoDatabase } from "../../storage/demo-database";

import type {
  CreateQuoteRequestInput,
  QuoteSubmissionResult,
} from "../types";

import type { QuoteRequestRepository } from "./quote-request.repository";

const QUOTE_REQUEST_STORE = "quoteRequests";

export class DemoQuoteRequestRepository
  implements QuoteRequestRepository
{
  async create(
    input: CreateQuoteRequestInput,
  ): Promise<QuoteSubmissionResult> {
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

        const store = transaction.objectStore(
          QUOTE_REQUEST_STORE,
        );

        store.add({
          ...input,
          ...result,
        });

        transaction.oncomplete = () => {
          database.close();
          resolve(result);
        };

        transaction.onerror = () => {
          database.close();

          reject(
            transaction.error ??
              new Error("Failed to save quote request."),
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