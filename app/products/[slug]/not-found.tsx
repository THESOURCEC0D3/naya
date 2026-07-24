import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <PackageSearch
        size={40}
        strokeWidth={1.5}
        aria-hidden
        className="mx-auto text-sage"
      />
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
        Product not found
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        We couldn&apos;t find the product you&apos;re looking for. It may have
        been renamed, or it&apos;s no longer part of the catalogue.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        Browse all products
        <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
      </Link>
    </div>
  );
}
