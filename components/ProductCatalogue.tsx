"use client";

import { useMemo, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpDown, Check, Search, X } from "lucide-react";
import type { Product, ProductCategory } from "@/types/product";
import { PRODUCT_CATEGORIES } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";
import { EASE, fadeUp } from "@/lib/motion";

type CategoryFilter = "All" | ProductCategory;

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

interface ProductCatalogueProps {
  products: Product[];
  /** Optional category preselected via /products?category=... */
  initialCategory?: CategoryFilter;
}

export default function ProductCatalogue({
  products,
  initialCategory = "All",
}: ProductCatalogueProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sort, setSort] = useState<SortOption>("featured");

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        q === "" ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    // Copy before sorting — never mutate the shared catalogue array.
    const sorted = [...filtered];
    switch (sort) {
      case "featured":
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
      case "newest":
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
    }
    return sorted;
  }, [products, query, category, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* Search + sort row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.15 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <Search
              size={18}
              strokeWidth={1.75}
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, description, or category…"
              className="h-12 w-full rounded-xl border border-line bg-surface pl-11 pr-4 text-sm text-charcoal placeholder:text-muted focus:border-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            />
          </div>

          <div className="relative sm:w-56">
            <ArrowUpDown
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="product-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="product-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-line bg-surface pl-11 pr-4 text-sm text-charcoal focus:border-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.25 }}
          role="group"
          aria-label="Filter by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {(["All", ...PRODUCT_CATEGORIES] as CategoryFilter[]).map((option) => {
            const selected = category === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setCategory(option)}
                aria-pressed={selected}
                className={`flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 ${
                  selected
                    ? "border-charcoal bg-charcoal font-medium text-cream"
                    : "border-line bg-surface text-muted hover:border-charcoal hover:text-charcoal"
                }`}
              >
                {/* Check icon so selection never relies on color alone */}
                {selected && <Check size={14} strokeWidth={2.5} aria-hidden />}
                {option}
              </button>
            );
          })}
        </motion.div>

        {/* Result count — polite live region so screen readers hear updates */}
        <p role="status" aria-live="polite" className="mt-8 text-sm text-muted">
          {visibleProducts.length === 0
            ? "No products found"
            : `Showing ${visibleProducts.length} of ${products.length} products`}
        </p>

        <div className="mt-4">
          {visibleProducts.length > 0 ? (
            <ProductGrid products={visibleProducts} />
          ) : (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-line bg-surface px-6 py-16 text-center"
            >
              <p className="text-lg font-semibold text-charcoal">
                No products found
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                Nothing matches your current search and filters. Try a
                different keyword, or browse the full catalogue.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-charcoal px-6 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
              >
                <X size={16} strokeWidth={1.75} aria-hidden />
                Clear search & filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
