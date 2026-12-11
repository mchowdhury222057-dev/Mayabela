"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { CartProvider } from "./CartContext";
import { LanguageProvider } from "./LanguageContext";
import { ShopUIProvider } from "./ShopUIContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <CartProvider>
          <ShopUIProvider>{children}</ShopUIProvider>
        </CartProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
