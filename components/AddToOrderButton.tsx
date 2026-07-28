"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/types/product";
import { useOrder } from "@/hooks/useOrder";

interface AddToOrderButtonProps {
  product: Product;
}

/**
 * Primary "Add to Order" action for the product detail page.
 *
 * Mirrors the temporary local-feedback pattern already used in ProductCard.
 * When the shared Order List (React Context) lands in a later phase, only
 * `handleAdd` changes to call `addItem(product)` — the markup and states here
 * stay exactly as they are.
 */
export default function AddToOrderButton({ product }: AddToOrderButtonProps) {
  const { addItem } = useOrder();
  const [added, setAdded] = useState(false);
  const disabled = !product.inStock;

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
  };

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={handleAdd}
        disabled={disabled || added}
        className={`flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 ${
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
              Added to order
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-2"
            >
              {disabled ? (
                "Currently unavailable"
              ) : (
                <>
                  <Plus size={16} strokeWidth={2} aria-hidden />
                  Add to Order
                </>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </MotionConfig>
  );
}
