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

export async function getAdminQuoteRequests(
  input: AdminQuoteRequestListParams = {},
): Promise<AdminQuoteRequestListResult> {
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
export async function getAdminQuoteRequestById(
  id: string,
): Promise<AdminQuoteRequestDetail> {
  const response = await adminApiRequest<AdminQuoteRequestDetailApiResponse>(
    `/api/admin/quote-requests/${encodeURIComponent(id)}`,
    {
      method: "GET",
    },
  );

  return response.data;
}
export async function downloadAdminQuoteRequestAttachment(
  requestId: string,
  attachmentId: string,
): Promise<{ blob: Blob; filename: string | null }> {
  return adminApiDownload(
    `/api/admin/quote-requests/${encodeURIComponent(requestId)}/attachments/${encodeURIComponent(attachmentId)}/download`,
    {
      method: "GET",
    },
  );
}
export async function updateAdminQuoteRequestStatus(
  requestId: string,
  toStatus: AdminQuoteRequestStatus,
): Promise<void> {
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
export async function getAdminQuoteRequestStats(): Promise<AdminQuoteRequestStats> {
  const response = await adminApiRequest<{
    data: AdminQuoteRequestStats;
  }>("/api/admin/quote-requests/stats", {
    method: "GET",
  });

  return response.data;
}
