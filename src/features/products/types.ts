// Product Categories
export type ProductCategory =
  | "pumps"
  | "valves"
  | "instrumentation"
  | "electricalEquipment";

// Product Technical Specification
export interface ProductSpecification {
  labelKey: string;
  value: string;
}

// Product Catalog PDF
export interface ProductCatalogFile {
  href: string;
  fileName: string;
  labelKey: string;
}

// Main Product Model
export interface Product {
  // Basic Information
  slug: string;
  category: ProductCategory;
  image: string;
  titleKey: string;
  descriptionKey: string;

  // Technical Information
  technicalDescriptionKey?: string;

  // Product Features
  featureKeys?: string[];

  // Technical Specifications
  specifications?: ProductSpecification[];

  // Product Catalog
  catalog?: ProductCatalogFile;
}

// Featured Product
export type FeaturedProduct = Product;
