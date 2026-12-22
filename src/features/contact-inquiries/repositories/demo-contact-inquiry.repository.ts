import { openDemoDatabase } from "../../storage/demo-database";

import type {
  CreateContactInquiryInput,
  ContactInquirySubmissionResult,
  TrackContactInquiryInput,
  ContactInquiryTrackingOperationResult,
  ContactInquiryAdminActionInput,
  ContactInquiryAdminActionPreviewResult,
  UpdateContactInquiryAdminActionInput,
  ContactInquiryAdminActionUpdateResult,
  ContactInquiryStatus,
  ContactInquiryStatusHistoryItem,
} from "../types";

import type { ContactInquiryRepository } from "./contact-inquiry.repository";

const CONTACT_INQUIRY_STORE = "contactInquiries";

interface DemoContactInquiryRecord extends CreateContactInquiryInput {
  id: string;
  trackingCode: string;
  status: ContactInquiryStatus;
  createdAt: string;
  updatedAt: string;
  statusHistory: ContactInquiryStatusHistoryItem[];
}

export class DemoContactInquiryRepository implements ContactInquiryRepository {
  // Create Contact Inquiry
  async create(
    input: CreateContactInquiryInput,
  ): Promise<ContactInquirySubmissionResult> {
    const database = await openDemoDatabase();

    return new Promise((resolve, reject) => {
      let result: ContactInquirySubmissionResult = {
        mode: "demo",
      };

      try {
        const transaction = database.transaction(
          CONTACT_INQUIRY_STORE,
          "readwrite",
        );

        const store = transaction.objectStore(CONTACT_INQUIRY_STORE);

        const request = store.getAll() as IDBRequest<
          DemoContactInquiryRecord[]
        >;

        request.onsuccess = () => {
          // Prevent duplicate submissions with the same idempotency key.
          const existingInquiry = request.result.find(
            (inquiry) => inquiry.idempotencyKey === input.idempotencyKey,
          );

          if (existingInquiry) {
            return;
          }

          const id = crypto.randomUUID();
          const now = new Date().toISOString();

          const randomPart = crypto
            .randomUUID()
            .replace(/-/g, "")
            .slice(0, 20)
            .toUpperCase();

          const record: DemoContactInquiryRecord = {
            ...input,
            id,
            trackingCode: `ART-CI-${new Date().getFullYear()}-${randomPart}`,
            status: "RECEIVED",
            createdAt: now,
            updatedAt: now,
            statusHistory: [
              {
                status: "RECEIVED",
                createdAt: now,
              },
            ],
          };

          store.add(record);
        };

        transaction.oncomplete = () => {
          database.close();
          resolve(result);
        };

        transaction.onerror = () => {
          database.close();

          reject(
            transaction.error ?? new Error("Failed to save contact inquiry."),
          );
        };

        transaction.onabort = () => {
          database.close();

          reject(
            transaction.error ??
              new Error("Contact inquiry transaction was aborted."),
          );
        };
      } catch (error) {
        database.close();
        reject(error);
      }
    });
  }

  // Track Contact Inquiry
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
