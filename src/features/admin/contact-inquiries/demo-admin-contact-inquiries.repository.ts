import { openDemoDatabase } from "../../storage/demo-database";
import { AdminApiError } from "../api/admin-api.client";

import type {
  AdminContactInquiryDetail,
  AdminContactInquiryListItem,
  AdminContactInquiryListParams,
  AdminContactInquiryListResult,
  AdminContactInquiryStatus,
  AdminContactInquiryStatusHistoryItem,
  AdminContactInquiryStats,
  AdminContactInquiryTargetStatus,
} from "./admin-contact-inquiry.types";

const CONTACT_INQUIRY_STORE = "contactInquiries";

interface LegacyStatusHistoryItem {
  status: AdminContactInquiryStatus;
  createdAt: string;
}

type StoredStatusHistoryItem =
  | LegacyStatusHistoryItem
  | AdminContactInquiryStatusHistoryItem;

interface StoredDemoContactInquiry {
  id: string;
  idempotencyKey: string;
  trackingCode: string;

  fullName: string;
  email: string;
  companyName: string | null;
  subject: string;
  message: string;

  locale: "fa" | "en";

  status: AdminContactInquiryStatus;
  createdAt: string;
  updatedAt: string;

  statusHistory: StoredStatusHistoryItem[];
}

const ALLOWED_NEXT_STATUSES: Record<
  AdminContactInquiryStatus,
  AdminContactInquiryTargetStatus[]
> = {
  RECEIVED: ["UNDER_REVIEW", "CLOSED"],
  UNDER_REVIEW: ["REPLIED", "CLOSED"],
  REPLIED: ["CLOSED"],
  CLOSED: [],
};

// Read all stored contact inquiries.
async function getAllRecords(): Promise<StoredDemoContactInquiry[]> {
  const database = await openDemoDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(CONTACT_INQUIRY_STORE, "readonly");

    const store = transaction.objectStore(CONTACT_INQUIRY_STORE);

    const request = store.getAll() as IDBRequest<StoredDemoContactInquiry[]>;

    let records: StoredDemoContactInquiry[] = [];

    request.onsuccess = () => {
      records = request.result;
    };

    transaction.oncomplete = () => {
      database.close();
      resolve(records);
    };

    transaction.onerror = () => {
      database.close();

      reject(
        transaction.error ?? new Error("Failed to read contact inquiries."),
      );
    };

    transaction.onabort = () => {
      database.close();

      reject(
        transaction.error ??
          new Error("Contact inquiry transaction was aborted."),
      );
    };
  });
}

// Convert stored status history into the admin dashboard format.
function toAdminStatusHistory(
  record: StoredDemoContactInquiry,
): AdminContactInquiryStatusHistoryItem[] {
  let previousStatus: AdminContactInquiryStatus | null = null;

  return (record.statusHistory ?? []).map((event, index) => {
    // Already in the admin history format.
    if ("toStatus" in event) {
      previousStatus = event.toStatus;
      return event;
    }

    // Convert the original Demo history format.
    const normalizedEvent: AdminContactInquiryStatusHistoryItem = {
      id: `${record.id}-history-${index + 1}`,
      fromStatus: previousStatus,
      toStatus: event.status,
      source: index === 0 ? "SYSTEM" : "ADMIN_DASHBOARD",
      createdAt: event.createdAt,
      adminEmail: null,
    };

    previousStatus = event.status;

    return normalizedEvent;
  });
}

// Convert stored records into the admin list format.
function toListItem(
  record: StoredDemoContactInquiry,
): AdminContactInquiryListItem {
  return {
    id: record.id,
    trackingCode: record.trackingCode,
    status: record.status,

    fullName: record.fullName,
    email: record.email,
    companyName: record.companyName,

    subject: record.subject,
    locale: record.locale === "fa" ? "FA" : "EN",

    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

// Convert a stored record into the admin detail format.
function toDetail(record: StoredDemoContactInquiry): AdminContactInquiryDetail {
  return {
    ...toListItem(record),
    message: record.message,
    statusHistory: toAdminStatusHistory(record),
  };
}

// Get filtered and paginated contact inquiries.
export async function getDemoAdminContactInquiries(
  input: AdminContactInquiryListParams = {},
): Promise<AdminContactInquiryListResult> {
  const records = await getAllRecords();

  const page = Math.max(1, input.page ?? 1);
  const pageSize = Math.max(1, input.pageSize ?? 10);

  let filteredRecords = [...records];

  if (input.status) {
    filteredRecords = filteredRecords.filter(
      (record) => record.status === input.status,
    );
  }

  if (input.search?.trim()) {
    const search = input.search.trim().toLowerCase();

    filteredRecords = filteredRecords.filter((record) => {
      const searchableValues = [
        record.trackingCode,
        record.fullName,
        record.email,
        record.companyName ?? "",
        record.subject,
      ];

      return searchableValues.some((value) =>
        value.toLowerCase().includes(search),
      );
    });
  }

  filteredRecords.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const total = filteredRecords.length;
  const totalPages = Math.ceil(total / pageSize);

  const startIndex = (page - 1) * pageSize;

  return {
    items: filteredRecords
      .slice(startIndex, startIndex + pageSize)
      .map(toListItem),

    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}

// Get a single contact inquiry.
export async function getDemoAdminContactInquiryById(
  id: string,
): Promise<AdminContactInquiryDetail> {
  const records = await getAllRecords();

  const record = records.find((item) => item.id === id);

  if (!record) {
    throw new AdminApiError(
      404,
      "CONTACT_INQUIRY_NOT_FOUND",
      "Contact inquiry not found.",
    );
  }

  return toDetail(record);
}

// Get contact inquiry statistics.
export async function getDemoAdminContactInquiryStats(): Promise<AdminContactInquiryStats> {
  const records = await getAllRecords();

  return {
    total: records.length,

    received: records.filter((record) => record.status === "RECEIVED").length,

    underReview: records.filter((record) => record.status === "UNDER_REVIEW")
      .length,

    replied: records.filter((record) => record.status === "REPLIED").length,

    closed: records.filter((record) => record.status === "CLOSED").length,
  };
}

// Update contact inquiry status.
export async function updateDemoAdminContactInquiryStatus(
  inquiryId: string,
  toStatus: AdminContactInquiryTargetStatus,
): Promise<void> {
  const database = await openDemoDatabase();

  return new Promise((resolve, reject) => {
    let failure: Error | null = null;

    try {
      const transaction = database.transaction(
        CONTACT_INQUIRY_STORE,
        "readwrite",
      );

      const store = transaction.objectStore(CONTACT_INQUIRY_STORE);

      const request = store.get(inquiryId) as IDBRequest<
        StoredDemoContactInquiry | undefined
      >;

      request.onsuccess = () => {
        const record = request.result;

        if (!record) {
          failure = new AdminApiError(
            404,
            "CONTACT_INQUIRY_NOT_FOUND",
            "Contact inquiry not found.",
          );

          transaction.abort();
          return;
        }

        const allowedStatuses = ALLOWED_NEXT_STATUSES[record.status];

        if (!allowedStatuses.includes(toStatus)) {
          failure = new AdminApiError(
            409,
            "INVALID_STATUS_TRANSITION",
            "Invalid contact inquiry status transition.",
          );

          transaction.abort();
          return;
        }

        const now = new Date().toISOString();

        const statusHistory = toAdminStatusHistory(record);

        statusHistory.push({
          id: crypto.randomUUID(),
          fromStatus: record.status,
          toStatus,
          source: "ADMIN_DASHBOARD",
          createdAt: now,
          adminEmail: "demo-admin@arta-engineering.local",
        });

        record.status = toStatus;
        record.updatedAt = now;
        record.statusHistory = statusHistory;

        store.put(record);
      };

      transaction.oncomplete = () => {
        database.close();
        resolve();
      };

      transaction.onerror = () => {
        database.close();

        reject(
          failure ??
            transaction.error ??
            new Error("Failed to update contact inquiry status."),
        );
      };

      transaction.onabort = () => {
        database.close();

        reject(
          failure ??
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
