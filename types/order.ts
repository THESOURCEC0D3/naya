import type { Product } from "@/types/product";

/**
 * A line in the Order List. Deliberately a SUBSET of Product — just enough to
 * render the row, calculate totals, and build the WhatsApp message. We don't
 * store the whole Product (description, ingredients, etc.) because the Order
 * List never needs it, and copying less keeps localStorage small and stable.
 */
export interface OrderItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

/**
 * The complete public Order API. Components consume this shape via the
 * `useOrder()` hook — never the raw Context — so the underlying store can be
 * swapped later (e.g. Zustand) without changing any UI.
 */
export interface OrderContextValue {
  items: OrderItem[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearOrder: () => void;
  /** Derived: Σ price × quantity. Never stored — always computed from items. */
  subtotal: number;
  /** Derived: Σ quantity (so 2 serums + 1 butter = 3, not 2). */
  totalItems: number;
}
