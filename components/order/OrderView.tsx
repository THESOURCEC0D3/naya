"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useOrder } from "@/hooks/useOrder";
import { EASE } from "@/lib/motion";
import EmptyOrder from "@/components/order/EmptyOrder";
import OrderItem from "@/components/order/OrderItem";
import OrderSummary from "@/components/order/OrderSummary";

// SSR-safe hydration flag: false on the server and during the hydration render,
// true thereafter. The idiomatic replacement for a mount effect — no
// setState-in-effect, and no hydration mismatch.
const noopSubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

/**
 * Client body of the /order page. The order lives in localStorage, so the true
 * list is only known on the client — we render a stable placeholder until
 * hydrated to avoid an empty-state flash for returning customers whose saved
 * order is about to load in.
 */
export default function OrderView() {
  const { items } = useOrder();
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="min-h-60" aria-hidden />;
  }

  if (items.length === 0) {
    return <EmptyOrder />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <ul className="space-y-4">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <OrderItem item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <OrderSummary />
      </div>
    </MotionConfig>
  );
}
