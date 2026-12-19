import { adminApiRequest } from "../api/admin-api.client";

import type {
  AdminQuoteRequestListApiResponse,
  AdminQuoteRequestListParams,
    AdminQuoteRequestListResult,
  AdminQuoteRequestDetail,
  AdminQuoteRequestDetailApiResponse,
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
  const response =
    await adminApiRequest<AdminQuoteRequestDetailApiResponse>(
      `/api/admin/quote-requests/${encodeURIComponent(id)}`,
      {
        method: "GET",
      },
    );

  return response.data;
}