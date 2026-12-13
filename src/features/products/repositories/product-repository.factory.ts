import { DemoProductRepository } from "./demo-product.repository";
import { ApiProductRepository } from "./api-product.repository";

import type { ProductRepository } from "./product.repository";

// Read the selected data mode from Vite environment variables.
const dataMode = import.meta.env.VITE_DATA_MODE ?? "demo";

// Create the appropriate repository.
function createProductRepository(): ProductRepository {
  switch (dataMode) {
    case "demo":
      return new DemoProductRepository();

    case "api":
      return new ApiProductRepository();

    default:
      throw new Error(
        `Unsupported VITE_DATA_MODE: ${dataMode}`,
      );
  }
}

// Create one shared repository instance.
const productRepository = createProductRepository();

export function getProductRepository(): ProductRepository {
  return productRepository;
}