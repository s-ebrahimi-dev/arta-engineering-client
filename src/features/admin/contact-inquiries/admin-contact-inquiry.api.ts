import { adminApiRequest } from "../api/admin-api.client";

import type {
  AdminContactInquiryDetail,
  AdminContactInquiryDetailApiResponse,
  AdminContactInquiryListApiResponse,
  AdminContactInquiryListParams,
  AdminContactInquiryListResult,
  AdminContactInquiryStats,
  AdminContactInquiryStatusUpdateApiResponse,
  AdminContactInquiryStatusUpdateResult,
  AdminContactInquiryTargetStatus,
} from "./admin-contact-inquiry.types";

import {
  getDemoAdminContactInquiries,
  getDemoAdminContactInquiryById,
  getDemoAdminContactInquiryStats,
  updateDemoAdminContactInquiryStatus,
} from "./demo-admin-contact-inquiries.repository";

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

// Get Contact Inquiries
export async function getAdminContactInquiries(
  input: AdminContactInquiryListParams = {},
): Promise<AdminContactInquiryListResult> {
  if (isDemoMode) {
    return getDemoAdminContactInquiries(input);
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
    ? `/api/admin/contact-inquiries?${queryString}`
    : "/api/admin/contact-inquiries";

  const response = await adminApiRequest<AdminContactInquiryListApiResponse>(
    endpoint,
    {
      method: "GET",
    },
  );

  return response.data;
}

// Get Contact Inquiry Details
export async function getAdminContactInquiryById(
  id: string,
): Promise<AdminContactInquiryDetail> {
  if (isDemoMode) {
    return getDemoAdminContactInquiryById(id);
  }

  const response = await adminApiRequest<AdminContactInquiryDetailApiResponse>(
    `/api/admin/contact-inquiries/${encodeURIComponent(id)}`,
    {
      method: "GET",
    },
  );

  return response.data;
}

// Update Contact Inquiry Status
export async function updateAdminContactInquiryStatus(
  inquiryId: string,
  toStatus: AdminContactInquiryTargetStatus,
): Promise<AdminContactInquiryStatusUpdateResult> {
  if (isDemoMode) {
    await updateDemoAdminContactInquiryStatus(inquiryId, toStatus);

    const updatedInquiry = await getDemoAdminContactInquiryById(inquiryId);

    return {
      id: updatedInquiry.id,
      trackingCode: updatedInquiry.trackingCode,
      status: updatedInquiry.status,
      updatedAt: updatedInquiry.updatedAt,
    };
  }

  const response =
    await adminApiRequest<AdminContactInquiryStatusUpdateApiResponse>(
      `/api/admin/contact-inquiries/${encodeURIComponent(inquiryId)}/status`,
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

  return response.data;
}

// Get Contact Inquiry Statistics
export async function getAdminContactInquiryStats(): Promise<AdminContactInquiryStats> {
  if (isDemoMode) {
    return getDemoAdminContactInquiryStats();
  }

  const response = await adminApiRequest<{
    data: AdminContactInquiryStats;
  }>("/api/admin/contact-inquiries/stats", {
    method: "GET",
  });

  return response.data;
}
