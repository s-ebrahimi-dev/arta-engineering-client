import type { Product } from "../types";

export interface ProductRepository {
  getAll(): Promise<Product[]>;

  getBySlug(slug: string): Promise<Product | null>;
}