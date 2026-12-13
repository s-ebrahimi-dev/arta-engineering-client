export type ApiProductCategory =
  | "PUMPS"
  | "VALVES"
  | "INSTRUMENTATION"
  | "ELECTRICAL_EQUIPMENT";

export interface ProductResponseDto {
  id: string;
  slug: string;
  category: ApiProductCategory;
  isActive: boolean;
}

export interface ProductsResponseDto {
  data: ProductResponseDto[];
}

export interface SingleProductResponseDto {
  data: ProductResponseDto;
}