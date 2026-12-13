import type { ProductRepository } from "./product.repository";

import { mapApiProductToProduct } from "../mappers/product.mapper";

import type {
  ProductsResponseDto,
  SingleProductResponseDto,
} from "../dto/product-response.dto";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000"
).replace(/\/+$/, "");

const PRODUCTS_ENDPOINT = `${API_BASE_URL}/api/products`;

export class ApiProductRepository implements ProductRepository {
  private async handleError(response: Response): Promise<never> {
    let message = `Request failed with status ${response.status}.`;

    try {
      const body = await response.json();

      if (body?.error?.message) {
        message = body.error.message;
      }
    } catch {
      // Keep the default error message.
    }

    throw new Error(message);
  }

  async getAll(): Promise<import("../types").Product[]> {
    const response = await fetch(PRODUCTS_ENDPOINT, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      await this.handleError(response);
    }

    const result =
      (await response.json()) as ProductsResponseDto;

    if (!Array.isArray(result.data)) {
      throw new Error("Invalid products response from API.");
    }

    return result.data.map(mapApiProductToProduct);
  }

  async getBySlug(
    slug: string,
  ): Promise<import("../types").Product | null> {
    const response = await fetch(
      `${PRODUCTS_ENDPOINT}/${encodeURIComponent(slug)}`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      await this.handleError(response);
    }

    const result =
      (await response.json()) as SingleProductResponseDto;

    if (!result.data) {
      throw new Error("Invalid product response from API.");
    }

    return mapApiProductToProduct(result.data);
  }
}