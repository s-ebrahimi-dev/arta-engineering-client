export type AdminQuoteRequestStatus =
  | "NEW"
  | "UNDER_REVIEW"
  | "QUOTED"
  | "CLOSED";

export type AdminQuoteRequestType =
  | "QUOTATION"
  | "TECHNICAL_CONSULTATION"
  | "PRODUCT_AVAILABILITY"
  | "OTHER";

export type ApiProductCategory =
  | "PUMPS"
  | "VALVES"
  | "INSTRUMENTATION"
  | "ELECTRICAL_EQUIPMENT";

export type AdminQuoteRequestLocale = "fa" | "en";

export interface AdminQuoteRequestListItem {
  id: string;
  referenceCode: string;
  status: AdminQuoteRequestStatus;

  firstName: string;
  lastName: string;
  email: string;
  companyName: string | null;

  productSlug: string;
  productCategory: ApiProductCategory;

  quantity: number | null;
  requestType: AdminQuoteRequestType;
  locale: AdminQuoteRequestLocale;

  createdAt: string;
  updatedAt: string;
}

export interface AdminQuoteRequestPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AdminQuoteRequestListResult {
  items: AdminQuoteRequestListItem[];
  pagination: AdminQuoteRequestPagination;
}

export interface AdminQuoteRequestListParams {
  page?: number;
  pageSize?: number;
  status?: AdminQuoteRequestStatus;
  search?: string;
}

export interface AdminQuoteRequestListApiResponse {
  data: AdminQuoteRequestListResult;
}
export type AdminQuoteRequestStatusChangeSource = "SYSTEM" | "ADMIN_DASHBOARD";

export interface AdminQuoteRequestAttachment {
  id: string;
  originalFilename: string;
  mimeType: string;
  fileSize: string;
  createdAt: string;
}

export interface AdminQuoteRequestStatusHistoryItem {
  id: string;
  fromStatus: AdminQuoteRequestStatus | null;
  toStatus: AdminQuoteRequestStatus;
  source: AdminQuoteRequestStatusChangeSource;
  createdAt: string;
  adminEmail: string | null;
}

export interface AdminQuoteRequestDetail extends AdminQuoteRequestListItem {
  phone: string;
  country: string | null;
  jobTitle: string | null;
  technicalRequirements: string | null;

  attachments: AdminQuoteRequestAttachment[];
  statusHistory: AdminQuoteRequestStatusHistoryItem[];
}

export interface AdminQuoteRequestDetailApiResponse {
  data: AdminQuoteRequestDetail;
}
export interface AdminQuoteRequestStats {
  total: number;
  new: number;
  underReview: number;
  quoted: number;
  closed: number;
}
