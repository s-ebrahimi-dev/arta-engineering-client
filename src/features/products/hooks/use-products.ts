import { useEffect, useState } from "react";

import type { Product } from "../types";

import { getProductRepository } from "../repositories/product-repository.factory";

interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
}

const productRepository = getProductRepository();

export function useProducts(
  initialProducts: Product[],
): UseProductsResult {
  const [products, setProducts] = useState<Product[]>(
    initialProducts,
  );

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError(null);

        const result = await productRepository.getAll();

        if (isActive) {
          setProducts(result);
        }
      } catch (cause: unknown) {
        if (isActive) {
          const repositoryError =
            cause instanceof Error
              ? cause
              : new Error("Failed to load products.");

          setError(repositoryError);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isActive = false;
    };
  }, [initialProducts]);

  return {
    products,
    isLoading,
    error,
  };
}