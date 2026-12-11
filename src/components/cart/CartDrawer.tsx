"use client";

import { AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CloseButton, Drawer } from "@/components/ui/Modal";
import { Divider } from "@/components/ui/Ornament";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { formatNumber, formatPrice } from "@/lib/currency";
import { CartItem } from "./CartItem";

export function CartDrawer() {
  const { isCartOpen, closeCart, openCheckout } = useShopUI();
  const { lines, totalQuantity, subtotal } = useCart();
  const { t, lang } = useLanguage();
  const empty = lines.length === 0;

  return (
    <Drawer open={isCartOpen} onClose={closeCart} labelledBy="cart-title" side="right">
      <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
        <div>
          <h2 id="cart-title" className="font-display text-[calc(1.6rem*var(--heading-scale))] leading-tight text-forest">
            {t.cart.title}
          </h2>
          <p className="text-[0.82rem] text-earth/80" aria-live="polite">
            {t.cart.items(formatNumber(totalQuantity, lang))}
          </p>
        </div>
        <CloseButton onClick={closeCart} label={t.cart.close} />
      </div>

      {empty ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 text-gold">
            <ShoppingBag className="h-8 w-8" strokeWidth={1.1} aria-hidden="true" />
          </span>
          <p className="mt-7 font-display text-[calc(1.45rem*var(--heading-scale))] text-forest">{t.cart.empty}</p>
          <p className="mt-3 max-w-xs text-[0.95rem] text-earth/85">{t.cart.emptyText}</p>
          <Divider className="mt-7 justify-center" />
          <Button href="#collection" onClick={closeCart} variant="primary" size="md" className="mt-8">
            {t.cart.emptyCta}
          </Button>
        </div>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8" aria-label={t.cart.title}>
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <CartItem key={line.productId} line={line} />
              ))}
            </AnimatePresence>
          </ul>

          <div className="border-t border-line bg-parchment/60 px-6 pb-6 pt-5 sm:px-8">
            <dl className="space-y-2 text-[0.95rem]">
              <div className="flex justify-between text-earth">
                <dt>{t.cart.totalQuantity}</dt>
                <dd className="tabular-nums">{formatNumber(totalQuantity, lang)}</dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="text-forest">{t.cart.subtotal}</dt>
                <dd className="font-display text-[1.6rem] text-forest">{formatPrice(subtotal, lang)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[0.78rem] text-earth/75">{t.cart.deliveryNote}</p>
            <Button variant="primary" size="lg" className="mt-5 w-full" onClick={openCheckout} aria-haspopup="dialog">
              {t.cart.checkout}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={closeCart}
              className="mt-3 w-full py-2 text-center text-[0.9rem] text-forest/80 underline decoration-gold/50 underline-offset-[6px] hover:text-forest"
            >
              {t.cart.continue}
            </button>
          </div>
        </>
      )}
    </Drawer>
  );
}
