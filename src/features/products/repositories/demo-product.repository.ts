import { openDemoDatabase } from "../../storage/demo-database";
import type { Product } from "../types";
import type { ProductRepository } from "./product.repository";
const PRODUCT_STORE = "products";
export class DemoProductRepository implements ProductRepository {
  // Execute a read-only IndexedDB transaction.
  private async read<T>(
    createRequest: (store: IDBObjectStore) => IDBRequest<T>,
  ): Promise<T> {
    const database = await openDemoDatabase();

    return new Promise((resolve, reject) => {
      let result!: T;

      try {
        const transaction = database.transaction(PRODUCT_STORE, "readonly");

        const request = createRequest(transaction.objectStore(PRODUCT_STORE));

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
            transaction.error ?? new Error("IndexedDB transaction failed."),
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
    return this.read<Product[]>(
      (store) => store.getAll() as IDBRequest<Product[]>,
    );
  }

  async getBySlug(slug: string): Promise<Product | null> {
    const product = await this.read<Product | undefined>(
      (store) => store.get(slug) as IDBRequest<Product | undefined>,
    );

    return product ?? null;
  }
}
