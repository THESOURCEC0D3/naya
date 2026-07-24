"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { Check, MessageCircle, Sparkles, XCircle } from "lucide-react";
import type { Product } from "@/types/product";
import {
  formatNaira,
  getAvailabilityWhatsAppUrl,
  getGeneralWhatsAppUrl,
  getProductWhatsAppUrl,
} from "@/lib/whatsapp";
import { EASE } from "@/lib/motion";
import AddToOrderButton from "@/components/AddToOrderButton";

interface ProductMainSectionProps {
  product: Product;
}

/**
 * The hero of the product detail page: image + core buying information.
 * Client Component only because of the subtle entrance animation; the data
 * itself is passed down from the Server Component page.
 */
export default function ProductMainSection({ product }: ProductMainSectionProps) {
  const inStock = product.inStock;
  // Reuse the centralized WhatsApp helpers — no hardcoded numbers or messages.
  const whatsappUrl = inStock
    ? getProductWhatsAppUrl(product)
    : getAvailabilityWhatsAppUrl(product);

  return (
    // reducedMotion="user" keeps opacity fades but drops transform motion when
    // the visitor prefers reduced motion — the same policy as the rest of NAYA.
    <MotionConfig reducedMotion="user">
      <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Product image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-white"
        >
          <Image
            src={product.image}
            alt={`${product.name} — ${product.category} product`}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:p-12"
          />
          {product.isNew && (
            <span className="absolute left-4 top-4 rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-charcoal">
              New
            </span>
          )}
        </motion.div>

        {/* Product information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          className="flex flex-col"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            {product.category}
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-charcoal">
            {formatNaira(product.price)}
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          {/* Availability — icon + text, never color alone */}
          <div className="mt-5">
            {inStock ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3 py-1.5 text-sm font-medium text-charcoal">
                <Check size={16} strokeWidth={2.5} aria-hidden className="text-sage" />
                In stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm font-medium text-muted">
                <XCircle size={16} strokeWidth={2} aria-hidden />
                Currently unavailable
              </span>
            )}
          </div>

          {/* Primary actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="sm:flex-1">
              <AddToOrderButton product={product} />
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-charcoal bg-surface px-6 text-sm font-medium text-charcoal transition-colors duration-200 hover:bg-charcoal hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 sm:flex-1"
            >
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
              {inStock ? "Order on WhatsApp" : "Ask About Availability"}
            </a>
          </div>

          {/* Help entry point — real human help now; AI assistant lands later */}
          <div className="mt-6 rounded-2xl border border-line bg-surface p-4">
            <p className="text-sm font-medium text-charcoal">
              Not sure if this is right for you?
            </p>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 rounded text-sm font-medium text-sage transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
            >
              <Sparkles size={15} strokeWidth={1.75} aria-hidden />
              Chat with us
              <span aria-hidden>→</span>
            </a>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
