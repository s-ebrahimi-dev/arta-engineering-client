import { featuredProducts } from "../data/featured-products";

import type {
  Product,
  ProductCategory,
} from "../types";

import type {
  ProductResponseDto,
} from "../dto/product-response.dto";

// Map Backend categories to Frontend categories.
const categoryMap: Record<
  ProductResponseDto["category"],
  ProductCategory
> = {
  PUMPS: "pumps",
  VALVES: "valves",
  INSTRUMENTATION: "instrumentation",
  ELECTRICAL_EQUIPMENT: "electricalEquipment",
};

// Index static product content by slug.
const productContentBySlug = new Map<string, Product>(
  featuredProducts.map((product) => [
    product.slug,
    product,
  ]),
);

// Convert API product data into the Frontend Product model.
export function mapApiProductToProduct(
  apiProduct: ProductResponseDto,
): Product {
  const productContent = productContentBySlug.get(
    apiProduct.slug,
  );

  if (!productContent) {
    throw new Error(
      `Frontend content not found for product: ${apiProduct.slug}`,
    );
  }

  return {
    ...productContent,
    category: categoryMap[apiProduct.category],
  };
}