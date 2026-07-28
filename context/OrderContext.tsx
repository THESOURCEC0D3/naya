"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import type { Product } from "@/types/product";
import type { OrderContextValue, OrderItem } from "@/types/order";

const STORAGE_KEY = "naya-order";

/**
 * Why a reducer: every Order mutation is a small, well-defined state
 * transition (add / remove / +1 / -1 / clear / hydrate). A reducer keeps that
 * logic in one pure, testable place instead of scattered setState calls.
 */
type Action =
  | { type: "HYDRATE"; items: OrderItem[] }
  | { type: "ADD"; product: Product }
  | { type: "REMOVE"; id: string }
  | { type: "INCREASE"; id: string }
  | { type: "DECREASE"; id: string }
  | { type: "CLEAR" };

function reducer(state: OrderItem[], action: Action): OrderItem[] {
  switch (action.type) {
    case "HYDRATE":
      return action.items;

    case "ADD": {
      const { product } = action;
      const existing = state.find((item) => item.id === product.id);
      // Merge duplicates into one row: adding a product already in the order
      // just bumps its quantity, so the customer never sees repeated rows.
      if (existing) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...state,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: 1,
        },
      ];
    }

    case "REMOVE":
      return state.filter((item) => item.id !== action.id);

    case "INCREASE":
      return state.map((item) =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "DECREASE":
      // Decrement, then drop anything that reaches zero — so "-" past 1
      // removes the item and quantities can never go negative.
      return state
        .map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

/** Safely parse persisted order data — never trust localStorage blindly. */
function parseStored(raw: string | null): OrderItem[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (item): item is OrderItem =>
        item &&
        typeof item.id === "string" &&
        typeof item.slug === "string" &&
        typeof item.name === "string" &&
        typeof item.image === "string" &&
        typeof item.price === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    // Corrupted / non-JSON value — start clean rather than crash.
    return [];
  }
}

export const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);

  // Load once, on the client only. We start empty and hydrate in an effect so
  // the server-rendered HTML and the first client render match (localStorage
  // doesn't exist on the server) — no hydration mismatch.
  useEffect(() => {
    try {
      dispatch({
        type: "HYDRATE",
        items: parseStored(localStorage.getItem(STORAGE_KEY)),
      });
    } catch {
      // Storage unavailable (e.g. private mode) — remain empty.
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist on every change, but only AFTER the initial load — otherwise the
  // empty starting state would overwrite the saved order before we read it.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Write failed (quota / private mode) — ignore, keep working in memory.
    }
  }, [items, hydrated]);

  // Stable action creators so consumers don't re-render from new fn identities.
  const addItem = useCallback(
    (product: Product) => dispatch({ type: "ADD", product }),
    []
  );
  const removeItem = useCallback((id: string) => dispatch({ type: "REMOVE", id }), []);
  const increaseQuantity = useCallback(
    (id: string) => dispatch({ type: "INCREASE", id }),
    []
  );
  const decreaseQuantity = useCallback(
    (id: string) => dispatch({ type: "DECREASE", id }),
    []
  );
  const clearOrder = useCallback(() => dispatch({ type: "CLEAR" }), []);

  // Derived, never stored — the single source of truth is `items`. Storing a
  // subtotal separately risks it drifting out of sync with the list.
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      items,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearOrder,
      subtotal,
      totalItems,
    }),
    [
      items,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearOrder,
      subtotal,
      totalItems,
    ]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}
