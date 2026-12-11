"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  CART_STORAGE_KEY,
  cartQuantity,
  cartSubtotal,
  clampQuantity,
  parseStoredCart,
  resolveCartLines,
} from "@/lib/cart";
import { createLocalStore } from "@/lib/storage";
import { productById } from "@/data/products";
import type { CartLine, ResolvedCartLine } from "@/types";

interface CartContextValue {
  lines: ResolvedCartLine[];
  totalQuantity: number;
  subtotal: number;
  /** True once the browser snapshot is in use (false during SSR/hydration). */
  ready: boolean;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  quantityOf: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);
const cartStore = createLocalStore(CART_STORAGE_KEY);

/** Read-modify-write against the store so actions never use stale state. */
function updateCart(updater: (lines: CartLine[]) => CartLine[]) {
  const next = updater(parseStoredCart(cartStore.read()));
  cartStore.write(next.length ? JSON.stringify(next) : null);
}

const subscribeNoop = () => () => {};

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const ready = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const lines = useMemo(() => resolveCartLines(parseStoredCart(raw)), [raw]);
  const totalQuantity = useMemo(() => cartQuantity(lines), [lines]);
  const subtotal = useMemo(() => cartSubtotal(lines), [lines]);

  const addItem = useCallback((productId: string, quantity = 1) => {
    if (!productById.has(productId)) return;
    updateCart((current) => {
      const existing = current.find((line) => line.productId === productId);
      if (existing) {
        return current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
            : line,
        );
      }
      return [...current, { productId, quantity: clampQuantity(quantity) }];
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    updateCart((current) =>
      current.map((line) =>
        line.productId === productId ? { ...line, quantity: clampQuantity(quantity) } : line,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    updateCart((current) => current.filter((line) => line.productId !== productId));
  }, []);

  const increment = useCallback(
    (productId: string) =>
      updateCart((current) =>
        current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: clampQuantity(line.quantity + 1) }
            : line,
        ),
      ),
    [],
  );

  const decrement = useCallback(
    (productId: string) =>
      updateCart((current) =>
        current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: clampQuantity(line.quantity - 1) }
            : line,
        ),
      ),
    [],
  );

  const clear = useCallback(() => cartStore.write(null), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totalQuantity,
      subtotal,
      ready,
      addItem,
      setQuantity,
      increment,
      decrement,
      removeItem,
      clear,
      quantityOf: (productId) => lines.find((l) => l.productId === productId)?.quantity ?? 0,
    }),
    [lines, totalQuantity, subtotal, ready, addItem, setQuantity, increment, decrement, removeItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
