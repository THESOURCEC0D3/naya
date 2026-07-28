import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

/**
 * Empty-order state. No hooks, no interactivity beyond a link — a plain
 * presentational component so the page never looks broken when there's
 * nothing in the order yet.
 */
export default function EmptyOrder() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-16 text-center">
      <ShoppingBag
        size={40}
        strokeWidth={1.5}
        aria-hidden
        className="mx-auto text-sage"
      />
      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-charcoal">
        Your Order is Empty
      </h2>
      <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
        Browse our products and add the items you&apos;d like to order.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        Explore Products
        <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
      </Link>
    </div>
  );
}
