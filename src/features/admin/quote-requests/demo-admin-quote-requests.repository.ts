import { openDemoDatabase } from "../../storage/demo-database";
import { AdminApiError } from "../api/admin-api.client";

import type {
  AdminQuoteRequestListItem,
  AdminQuoteRequestListParams,
  AdminQuoteRequestListResult,
  AdminQuoteRequestDetail,
  AdminQuoteRequestStats,
  AdminQuoteRequestStatus,
  AdminQuoteRequestAttachment,
} from "./admin-quote-request.types";

const QUOTE_REQUEST_STORE = "quoteRequests";

interface StoredDemoQuoteRequest extends AdminQuoteRequestDetail {
  attachments: Array<
    AdminQuoteRequestAttachment & {
      file?: File;
    }
  >;
}

const ALLOWED_NEXT_STATUSES: Record<
  AdminQuoteRequestStatus,
  AdminQuoteRequestStatus[]
> = {
  NEW: ["UNDER_REVIEW", "CLOSED"],
  UNDER_REVIEW: ["QUOTED", "CLOSED"],
  QUOTED: ["CLOSED"],
  CLOSED: [],
};

// Read all stored quote requests.
async function getAllRecords(): Promise<StoredDemoQuoteRequest[]> {
  const database = await openDemoDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(QUOTE_REQUEST_STORE, "readonly");

    const store = transaction.objectStore(QUOTE_REQUEST_STORE);

    const request = store.getAll() as IDBRequest<StoredDemoQuoteRequest[]>;

    let records: StoredDemoQuoteRequest[] = [];

    request.onsuccess = () => {
      records = request.result;
    };

    transaction.oncomplete = () => {
      database.close();
      resolve(records);
    };

    transaction.onerror = () => {
      database.close();

      reject(transaction.error ?? new Error("Failed to read quote requests."));
    };

    transaction.onabort = () => {
      database.close();

      reject(
        transaction.error ??
          new Error("Quote request transaction was aborted."),
      );
    };
  });
}

// Convert stored records into the admin list format.
function toListItem(record: StoredDemoQuoteRequest): AdminQuoteRequestListItem {
  return {
    id: record.id,
    referenceCode: record.referenceCode,
    status: record.status,

    firstName: record.firstName,
    lastName: record.lastName,
    email: record.email,
    companyName: record.companyName,

    productSlug: record.productSlug,
    productCategory: record.productCategory,

    quantity: record.quantity,
    requestType: record.requestType,
    locale: record.locale,

    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

// Remove File objects from attachment metadata.
function toDetail(record: StoredDemoQuoteRequest): AdminQuoteRequestDetail {
  return {
    ...toListItem(record),

    phone: record.phone,
    country: record.country,
    jobTitle: record.jobTitle,

    technicalRequirements: record.technicalRequirements,

    attachments: record.attachments.map(
      ({ file: _file, ...attachment }) => attachment,
    ),

    statusHistory: record.statusHistory,
  };
}

// Get filtered and paginated quote requests.
export async function getDemoAdminQuoteRequests(
  input: AdminQuoteRequestListParams = {},
): Promise<AdminQuoteRequestListResult> {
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
        record.referenceCode,
        record.firstName,
        record.lastName,
        record.email,
        record.companyName ?? "",
        record.productSlug,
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

  const items = filteredRecords
    .slice(startIndex, startIndex + pageSize)
    .map(toListItem);

  return {
    items,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}

// Get a single quote request.
export async function getDemoAdminQuoteRequestById(
  id: string,
): Promise<AdminQuoteRequestDetail> {
  const records = await getAllRecords();

  const record = records.find((item) => item.id === id);

  if (!record) {
    throw new AdminApiError(
      404,
      "QUOTE_REQUEST_NOT_FOUND",
      "Quote request not found.",
    );
  }

  return toDetail(record);
}

// Get quote request statistics.
export async function getDemoAdminQuoteRequestStats(): Promise<AdminQuoteRequestStats> {
  const records = await getAllRecords();

  return {
    total: records.length,
    new: records.filter((record) => record.status === "NEW").length,
    underReview: records.filter((record) => record.status === "UNDER_REVIEW")
      .length,
    quoted: records.filter((record) => record.status === "QUOTED").length,
    closed: records.filter((record) => record.status === "CLOSED").length,
  };
}

// Update quote request status.
export async function updateDemoAdminQuoteRequestStatus(
  requestId: string,
  toStatus: AdminQuoteRequestStatus,
): Promise<void> {
  const database = await openDemoDatabase();

  return new Promise((resolve, reject) => {
    let failure: Error | null = null;

    try {
      const transaction = database.transaction(
        QUOTE_REQUEST_STORE,
        "readwrite",
      );

      const store = transaction.objectStore(QUOTE_REQUEST_STORE);

      const request = store.get(requestId) as IDBRequest<
        StoredDemoQuoteRequest | undefined
      >;

      request.onsuccess = () => {
        const record = request.result;

        if (!record) {
          failure = new AdminApiError(
            404,
            "QUOTE_REQUEST_NOT_FOUND",
            "Quote request not found.",
          );

          transaction.abort();
          return;
        }

        const allowedStatuses = ALLOWED_NEXT_STATUSES[record.status];

        if (!allowedStatuses.includes(toStatus)) {
          failure = new AdminApiError(
            409,
            "INVALID_STATUS_TRANSITION",
            "Invalid quote request status transition.",
          );

          transaction.abort();
          return;
        }

        const now = new Date().toISOString();

        record.statusHistory.push({
          id: crypto.randomUUID(),
          fromStatus: record.status,
          toStatus,
          source: "ADMIN_DASHBOARD",
          createdAt: now,
          adminEmail: "demo-admin@arta-engineering.local",
        });

        record.status = toStatus;
        record.updatedAt = now;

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
            new Error("Failed to update quote request status."),
        );
      };

      transaction.onabort = () => {
        database.close();

        reject(
          failure ??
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

// Download a stored quote request attachment.
export async function downloadDemoAdminQuoteRequestAttachment(
  requestId: string,
  attachmentId: string,
): Promise<{ blob: Blob; filename: string | null }> {
  const records = await getAllRecords();

  const record = records.find((item) => item.id === requestId);

  if (!record) {
    throw new AdminApiError(
      404,
      "QUOTE_REQUEST_NOT_FOUND",
      "Quote request not found.",
    );
  }

  const attachment = record.attachments.find(
    (item) => item.id === attachmentId,
  );

  if (!attachment || !attachment.file) {
    throw new AdminApiError(
      404,
      "ATTACHMENT_NOT_FOUND",
      "Attachment not found.",
    );
  }

  return {
    blob: attachment.file,
    filename: attachment.originalFilename,
  };
}
