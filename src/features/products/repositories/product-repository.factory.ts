import { DemoProductRepository } from "./demo-product.repository";

import type { ProductRepository } from "./product.repository";

// Create one shared instance of the Demo Repository.
const demoProductRepository = new DemoProductRepository();

export function getProductRepository(): ProductRepository {
  return demoProductRepository;
}