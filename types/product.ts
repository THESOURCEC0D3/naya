export type ProductCategory =
  | "Skincare"
  | "Hair Care"
  | "Body Care"
  | "Fragrance"
  | "Hygiene & Grooming";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Skincare",
  "Hair Care",
  "Body Care",
  "Fragrance",
  "Hygiene & Grooming",
];

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  /** Price in Nigerian Naira (whole naira, no kobo). */
  price: number;
  /** Path under /public, e.g. "/images/shea-body-butter.jpg". */
  image: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  suitableFor: string[];
  howToUse: string;
  ingredients: string[];
  featured: boolean;
  isNew: boolean;
  inStock: boolean;
}
