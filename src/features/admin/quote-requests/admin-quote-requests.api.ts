import { adminApiDownload, adminApiRequest } from "../api/admin-api.client";

import type {
  AdminQuoteRequestListApiResponse,
  AdminQuoteRequestListParams,
  AdminQuoteRequestListResult,
  AdminQuoteRequestDetail,
  AdminQuoteRequestDetailApiResponse,
  AdminQuoteRequestStatus,
  AdminQuoteRequestStats,
} from "./admin-quote-request.types";

import {
  getDemoAdminQuoteRequests,
  getDemoAdminQuoteRequestById,
  getDemoAdminQuoteRequestStats,
  updateDemoAdminQuoteRequestStatus,
  downloadDemoAdminQuoteRequestAttachment,
} from "./demo-admin-quote-requests.repository";

const dataMode = import.meta.env.VITE_DATA_MODE ?? "demo";

const isDemoMode = (() => {
  switch (dataMode) {
    case "demo":
      return true;

    case "api":
      return false;

    default:
      throw new Error(`Unsupported data mode: ${dataMode}`);
  }
})();

// Get Quote Requests
export async function getAdminQuoteRequests(
  input: AdminQuoteRequestListParams = {},
): Promise<AdminQuoteRequestListResult> {
  if (isDemoMode) {
    return getDemoAdminQuoteRequests(input);
  }

  const params = new URLSearchParams();

  if (input.page !== undefined) {
    params.set("page", String(input.page));
  }

  if (input.pageSize !== undefined) {
    params.set("pageSize", String(input.pageSize));
  }

  if (input.status) {
    params.set("status", input.status);
  }

  if (input.search?.trim()) {
    params.set("search", input.search.trim());
  }

  const queryString = params.toString();

  const endpoint = queryString
    ? `/api/admin/quote-requests?${queryString}`
    : "/api/admin/quote-requests";

  const response = await adminApiRequest<AdminQuoteRequestListApiResponse>(
    endpoint,
    {
      method: "GET",
    },
  );

  return response.data;
}

// Get Quote Request Details
export async function getAdminQuoteRequestById(
  id: string,
): Promise<AdminQuoteRequestDetail> {
  if (isDemoMode) {
    return getDemoAdminQuoteRequestById(id);
  }

  const response = await adminApiRequest<AdminQuoteRequestDetailApiResponse>(
    `/api/admin/quote-requests/${encodeURIComponent(id)}`,
    {
      method: "GET",
    },
  );

  return response.data;
}

// Download Quote Request Attachment
export async function downloadAdminQuoteRequestAttachment(
  requestId: string,
  attachmentId: string,
): Promise<{ blob: Blob; filename: string | null }> {
  if (isDemoMode) {
    return downloadDemoAdminQuoteRequestAttachment(requestId, attachmentId);
  }

  return adminApiDownload(
    `/api/admin/quote-requests/${encodeURIComponent(requestId)}/attachments/${encodeURIComponent(attachmentId)}/download`,
    {
      method: "GET",
    },
  );
}

// Update Quote Request Status
export async function updateAdminQuoteRequestStatus(
  requestId: string,
  toStatus: AdminQuoteRequestStatus,
): Promise<void> {
  if (isDemoMode) {
    await updateDemoAdminQuoteRequestStatus(requestId, toStatus);
    return;
  }

  await adminApiRequest<{ data: unknown }>(
    `/api/admin/quote-requests/${encodeURIComponent(requestId)}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        toStatus,
      }),
    },
  );
}

// Get Quote Request Statistics
export async function getAdminQuoteRequestStats(): Promise<AdminQuoteRequestStats> {
  if (isDemoMode) {
    return getDemoAdminQuoteRequestStats();
  }

  const response = await adminApiRequest<{
    data: AdminQuoteRequestStats;
  }>("/api/admin/quote-requests/stats", {
    method: "GET",
  });

  return response.data;
}
