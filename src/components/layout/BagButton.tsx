"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { cn, localizeDigits } from "@/lib/utils";

export function BagButton({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { totalQuantity, ready } = useCart();
  const { openCart } = useShopUI();
  const { t, lang } = useLanguage();
  const count = ready ? totalQuantity : 0;
  const display = localizeDigits(count > 99 ? "99+" : count, lang);

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={t.nav.openBag(localizeDigits(count, lang))}
      aria-haspopup="dialog"
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500",
        tone === "light" ? "text-ivory hover:bg-ivory/10" : "text-forest hover:bg-forest/6",
      )}
    >
      <ShoppingBag className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.3} aria-hidden="true" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="absolute right-0.5 top-0.5 flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-gold px-1 text-[0.68rem] font-semibold leading-none text-tealeaf"
            aria-hidden="true"
          >
            {display}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
