"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useOrder } from "@/hooks/useOrder";
import { formatNaira, getOrderWhatsAppUrl } from "@/lib/whatsapp";

export default function OrderSummary() {
  const { items, subtotal, totalItems, clearOrder } = useOrder();
  // Two-step, in-page confirmation instead of window.confirm — accessible,
  // on-brand, and it never blocks the thread.
  const [confirmingClear, setConfirmingClear] = useState(false);

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold text-charcoal">Order Summary</h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted">Total items</dt>
          <dd className="font-medium text-charcoal">
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-3">
          <dt className="font-semibold text-charcoal">Subtotal</dt>
          <dd className="text-lg font-semibold text-charcoal">
            {formatNaira(subtotal)}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        An estimate — we&apos;ll confirm availability, delivery, and the final
        total with you on WhatsApp.
      </p>

      <a
        href={getOrderWhatsAppUrl(items)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
        Send Order on WhatsApp
      </a>

      <Link
        href="/products"
        className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-line bg-surface text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
      >
        Continue Shopping
      </Link>

      {/* Clear order — asks for confirmation before wiping the list */}
      <div className="mt-4 text-center">
        {confirmingClear ? (
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <span className="text-muted">Clear the whole order?</span>
            <button
              type="button"
              onClick={() => {
                clearOrder();
                setConfirmingClear(false);
              }}
              className="rounded font-semibold text-charcoal underline decoration-sage decoration-2 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              Yes, clear
            </button>
            <button
              type="button"
              onClick={() => setConfirmingClear(false)}
              className="rounded text-muted transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingClear(true)}
            className="rounded text-sm text-muted underline underline-offset-4 transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            Clear Order
          </button>
        )}
      </div>
    </div>
  );
}
