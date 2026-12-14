export type ApiQuoteRequestStatus =
  | "NEW"
  | "UNDER_REVIEW"
  | "QUOTED"
  | "CLOSED";

export interface QuoteRequestResponseDto {
  id: string;
  referenceCode: string;
  status: ApiQuoteRequestStatus;
  createdAt: string;
}

export interface CreateQuoteRequestResponseDto {
  data: QuoteRequestResponseDto;
}