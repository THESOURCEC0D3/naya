import type { Metadata } from "next";
import { products } from "@/data/products";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/types/product";
import ProductCatalogue from "@/components/ProductCatalogue";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Explore the full NAYA catalogue — skincare, hair care, body care, fragrance, and everyday personal-care essentials for everyone.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Next 16: searchParams is a Promise and must be awaited.
  const { category } = await searchParams;
  const initialCategory = PRODUCT_CATEGORIES.includes(category as ProductCategory)
    ? (category as ProductCategory)
    : "All";

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="The catalogue"
        heading="All Products"
        description="Everything NAYA in one place — skincare, hair care, body care, fragrance, and everyday personal-care essentials. Search, filter, and find what works for you."
      />
      <div className="mt-10">
        <ProductCatalogue products={products} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
