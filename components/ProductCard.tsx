"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import type { Product } from "@/types/product";
import { formatNaira, getProductWhatsAppUrl } from "@/lib/whatsapp";
import { useOrder } from "@/hooks/useOrder";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useOrder();
  const [added, setAdded] = useState(false);

  // Add to the shared Order List, and flash the local "Added" confirmation
  // (the animation stays exactly as before).
  const handleAddToOrder = () => {
    addItem(product);
    setAdded(true);
  };

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image well — fixed aspect ratio keeps every card aligned;
          object-contain never crops the product */}
      <Link
        href={`/products/${product.slug}`}
        aria-label={`View details for ${product.name}`}
        className="relative block aspect-square overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        <Image
          src={product.image}
          alt={`${product.name} — ${product.category} product`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {(product.isNew || !product.inStock) && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
              !product.inStock
                ? "bg-charcoal/70 text-cream"
                : "bg-sage-soft text-charcoal"
            }`}
          >
            {!product.inStock ? "Out of stock" : "New"}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-4 border-t border-line p-5">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sage">
            {product.category}
          </p>
          <h3 className="mt-1.5 text-base font-semibold text-charcoal">
            <Link
              href={`/products/${product.slug}`}
              className="transition-colors duration-200 hover:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {product.shortDescription}
          </p>
          <p className="mt-3 text-lg font-semibold text-charcoal">
            {formatNaira(product.price)}
          </p>
        </div>

        <div className="space-y-2">
          {/* Primary action — build a multi-product order */}
          <button
            type="button"
            onClick={handleAddToOrder}
            disabled={!product.inStock || added}
            className={`flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 ${
              added
                ? "bg-sage text-charcoal"
                : "bg-charcoal text-cream hover:bg-charcoal/85 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-2"
                >
                  <Check size={16} strokeWidth={2.5} aria-hidden />
                  Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  {product.inStock ? "Add to Order" : "Out of stock"}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Secondary action — learn more */}
          <Link
            href={`/products/${product.slug}`}
            className="flex h-11 w-full items-center justify-center rounded-full border border-line bg-surface text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            View Details
          </Link>

          {/* Supporting action — order this one product right now */}
          <a
            href={getProductWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-1 text-sm text-muted transition-colors duration-200 hover:text-charcoal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            <MessageCircle size={15} strokeWidth={1.75} aria-hidden />
            Order directly on WhatsApp
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
