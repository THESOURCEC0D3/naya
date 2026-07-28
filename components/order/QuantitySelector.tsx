"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  /** Product name, used to make each control's accessible label unique. */
  label: string;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  label,
}: QuantitySelectorProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="inline-flex items-center rounded-full border border-line bg-surface p-1">
        <button
          type="button"
          onClick={onDecrease}
          aria-label={`Decrease quantity of ${label}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal transition-colors duration-200 hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Minus size={15} strokeWidth={2} aria-hidden />
        </button>

        {/* Live region announces quantity changes; the animation is a subtle
            vertical swap between the old and new number. */}
        <span
          className="relative flex h-8 min-w-9 items-center justify-center overflow-hidden text-sm font-semibold text-charcoal"
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={quantity}
              initial={{ y: 9, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -9, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {quantity}
            </motion.span>
          </AnimatePresence>
          <span className="sr-only"> of {label}</span>
        </span>

        <button
          type="button"
          onClick={onIncrease}
          aria-label={`Increase quantity of ${label}`}
          className="flex h-8 w-8 items-center justify-center rounded-full text-charcoal transition-colors duration-200 hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Plus size={15} strokeWidth={2} aria-hidden />
        </button>
      </div>
    </MotionConfig>
  );
}
