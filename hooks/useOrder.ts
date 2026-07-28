"use client";

import { useContext } from "react";
import { OrderContext } from "@/context/OrderContext";
import type { OrderContextValue } from "@/types/order";

/**
 * The public API for the Order List.
 *
 * Every component reads the order through this hook — never the raw
 * OrderContext. That indirection is the point: the store could move from React
 * Context to Zustand (or anything else) and only this one file would change.
 * The throw also gives a clear error if a component is used outside the
 * provider, instead of a confusing "cannot read property of null".
 */
export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used within an <OrderProvider>.");
  }
  return context;
}
