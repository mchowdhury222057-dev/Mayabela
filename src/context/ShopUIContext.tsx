"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { OrderInquiry } from "@/types";

export type CheckoutView = { step: "closed" } | { step: "form" } | { step: "confirmed"; order: OrderInquiry };

interface Toast {
  id: number;
  productId: string;
}

interface ShopUIContextValue {
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  checkout: CheckoutView;
  openCheckout: () => void;
  confirmOrder: (order: OrderInquiry) => void;
  closeCheckout: () => void;
  toast: Toast | null;
  showAddedToast: (productId: string) => void;
  dismissToast: () => void;
}

const ShopUIContext = createContext<ShopUIContextValue | null>(null);

const TOAST_MS = 3200;

export function ShopUIProvider({ children }: { children: ReactNode }) {
  const [isCartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState<CheckoutView>({ step: "closed" });
  const [toast, setToast] = useState<Toast | null>(null);
  const toastCounter = useRef(0);

  const openCart = useCallback(() => {
    setToast(null);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const openCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckout({ step: "form" });
  }, []);
  const confirmOrder = useCallback((order: OrderInquiry) => setCheckout({ step: "confirmed", order }), []);
  const closeCheckout = useCallback(() => setCheckout({ step: "closed" }), []);

  const showAddedToast = useCallback((productId: string) => {
    toastCounter.current += 1;
    setToast({ id: toastCounter.current, productId });
  }, []);
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const value = useMemo<ShopUIContextValue>(
    () => ({
      isCartOpen,
      openCart,
      closeCart,
      checkout,
      openCheckout,
      confirmOrder,
      closeCheckout,
      toast,
      showAddedToast,
      dismissToast,
    }),
    [isCartOpen, openCart, closeCart, checkout, openCheckout, confirmOrder, closeCheckout, toast, showAddedToast, dismissToast],
  );

  return <ShopUIContext.Provider value={value}>{children}</ShopUIContext.Provider>;
}

export function useShopUI(): ShopUIContextValue {
  const ctx = useContext(ShopUIContext);
  if (!ctx) throw new Error("useShopUI must be used inside <ShopUIProvider>");
  return ctx;
}
