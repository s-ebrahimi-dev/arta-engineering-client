import { featuredProducts } from "../products/data/featured-products";

const DATABASE_NAME = "arta-engineering-demo";
const DATABASE_VERSION = 3;

const PRODUCT_STORE = "products";
const QUOTE_REQUEST_STORE = "quoteRequests";
const CONTACT_INQUIRY_STORE = "contactInquiries";

export function openDemoDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available in this environment."));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      // Create the product store if it does not exist.
      if (!database.objectStoreNames.contains(PRODUCT_STORE)) {
        const store = database.createObjectStore(PRODUCT_STORE, {
          keyPath: "slug",
        });

        featuredProducts.forEach((product) => {
          store.add(product);
        });
      }

      // Create the quote request store if it does not exist.
      if (!database.objectStoreNames.contains(QUOTE_REQUEST_STORE)) {
        database.createObjectStore(QUOTE_REQUEST_STORE, { keyPath: "id" });
      }

      // Create the contact inquiry store if it does not exist.
      if (!database.objectStoreNames.contains(CONTACT_INQUIRY_STORE)) {
        database.createObjectStore(CONTACT_INQUIRY_STORE, { keyPath: "id" });
      }
    };

    request.onsuccess = () => {
      const database = request.result;

      database.onversionchange = () => {
        database.close();
      };

      resolve(database);
    };

    request.onerror = () => {
      reject(request.error ?? new Error("Failed to open IndexedDB."));
    };

    request.onblocked = () => {
      reject(new Error("IndexedDB upgrade is blocked."));
    };
  });
}
