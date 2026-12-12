import { featuredProducts } from "../data/featured-products";

import type { Product } from "../types";
import type { ProductRepository } from "./product.repository";

const DATABASE_NAME = "arta-engineering-demo";
const DATABASE_VERSION = 1;
const PRODUCT_STORE = "products";

// Open IndexedDB and initialize its product store.
function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(
        new Error("IndexedDB is not available in this environment."),
      );
      return;
    }

    const request = indexedDB.open(
      DATABASE_NAME,
      DATABASE_VERSION,
    );

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(PRODUCT_STORE)) {
        const store = database.createObjectStore(
          PRODUCT_STORE,
          { keyPath: "slug" },
        );

        // Seed IndexedDB with the initial product data.
        featuredProducts.forEach((product) => {
          store.add(product);
        });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(
        request.error ??
          new Error("Failed to open IndexedDB."),
      );
    };

    request.onblocked = () => {
      reject(
        new Error("IndexedDB upgrade is blocked."),
      );
    };
  });
}

export class DemoProductRepository implements ProductRepository {

  // Execute a read-only IndexedDB transaction.
  private async read<T>(
    createRequest: (store: IDBObjectStore) => IDBRequest<T>,
  ): Promise<T> {
    const database = await openDatabase();

    return new Promise((resolve, reject) => {
      let result!: T;

      try {
        const transaction = database.transaction(
          PRODUCT_STORE,
          "readonly",
        );

        const request = createRequest(
          transaction.objectStore(PRODUCT_STORE),
        );

        request.onsuccess = () => {
          result = request.result;
        };

        transaction.oncomplete = () => {
          database.close();
          resolve(result);
        };

        transaction.onerror = () => {
          database.close();

          reject(
            transaction.error ??
              new Error("IndexedDB transaction failed."),
          );
        };

        transaction.onabort = () => {
          database.close();

          reject(
            transaction.error ??
              new Error("IndexedDB transaction was aborted."),
          );
        };
      } catch (error) {
        database.close();
        reject(error);
      }
    });
  }

  async getAll(): Promise<Product[]> {
    return this.read<Product[]>((store) =>
      store.getAll() as IDBRequest<Product[]>,
    );
  }

  async getBySlug(
    slug: string,
  ): Promise<Product | null> {
    const product = await this.read<Product | undefined>(
      (store) =>
        store.get(slug) as IDBRequest<Product | undefined>,
    );

    return product ?? null;
  }
}