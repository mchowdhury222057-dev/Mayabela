"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { productById } from "@/data/products";

/** Quiet confirmation after adding to the bag, with a shortcut to open it. */
export function AddedToast() {
  const { toast, dismissToast, openCart } = useShopUI();
  const { t, l } = useLanguage();
  const product = toast ? productById.get(toast.productId) : undefined;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:justify-end sm:px-8 sm:pb-8"
    >
      <AnimatePresence>
        {toast && product && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex w-full max-w-md items-center gap-3 border border-gold/30 bg-tealeaf px-4 py-3 text-ivory shadow-[0_20px_50px_-20px_rgb(19_38_31/0.6)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-soft">
              <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <p className="min-w-0 flex-1 text-[0.92rem] leading-snug">{t.cart.toastAdded(l(product.name))}</p>
            <button
              type="button"
              onClick={openCart}
              className="shrink-0 px-2 py-1.5 text-[0.88rem] text-gold-soft underline decoration-gold/50 underline-offset-4 hover:text-ivory"
            >
              {t.cart.viewBag}
            </button>
            <button
              type="button"
              onClick={dismissToast}
              aria-label={t.common.close}
              className="shrink-0 rounded-full p-1.5 text-ivory/60 hover:bg-ivory/10 hover:text-ivory"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
