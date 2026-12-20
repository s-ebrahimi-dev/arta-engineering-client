export type AdminContactInquiryStatus =
  | "RECEIVED"
  | "UNDER_REVIEW"
  | "REPLIED"
  | "CLOSED";

export type AdminContactInquiryTargetStatus = Exclude<
  AdminContactInquiryStatus,
  "RECEIVED"
>;

export type AdminContactInquiryLocale = "FA" | "EN";

export interface AdminContactInquiryListItem {
  id: string;
  trackingCode: string;
  status: AdminContactInquiryStatus;

  fullName: string;
  email: string;
  companyName: string | null;

  subject: string;
  locale: AdminContactInquiryLocale;

  createdAt: string;
  updatedAt: string;
}

export interface AdminContactInquiryPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AdminContactInquiryListResult {
  items: AdminContactInquiryListItem[];
  pagination: AdminContactInquiryPagination;
}

export interface AdminContactInquiryListParams {
  page?: number;
  pageSize?: number;
  status?: AdminContactInquiryStatus;
  search?: string;
}

export interface AdminContactInquiryListApiResponse {
  data: AdminContactInquiryListResult;
}

// Status History
export type AdminContactInquiryStatusChangeSource =
  | "SYSTEM"
  | "ADMIN_EMAIL_LINK"
  | "ADMIN_DASHBOARD";

export interface AdminContactInquiryStatusHistoryItem {
  id: string;
  fromStatus: AdminContactInquiryStatus | null;
  toStatus: AdminContactInquiryStatus;
  source: AdminContactInquiryStatusChangeSource;
  createdAt: string;
  adminEmail: string | null;
}

// Detail
export interface AdminContactInquiryDetail extends AdminContactInquiryListItem {
  message: string;
  statusHistory: AdminContactInquiryStatusHistoryItem[];
}

export interface AdminContactInquiryDetailApiResponse {
  data: AdminContactInquiryDetail;
}

// Statistics
export interface AdminContactInquiryStats {
  total: number;
  received: number;
  underReview: number;
  replied: number;
  closed: number;
}

// Status Update Response
export interface AdminContactInquiryStatusUpdateResult {
  id: string;
  trackingCode: string;
  status: AdminContactInquiryStatus;
  updatedAt: string;
}

export interface AdminContactInquiryStatusUpdateApiResponse {
  data: AdminContactInquiryStatusUpdateResult;
}
