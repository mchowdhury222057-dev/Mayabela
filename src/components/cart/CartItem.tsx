"use client";

import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { SafeImage } from "@/components/ui/SafeImage";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { images } from "@/data/images";
import { MAX_QUANTITY } from "@/lib/cart";
import { formatPrice } from "@/lib/currency";
import { localizeDigits } from "@/lib/utils";
import type { ResolvedCartLine } from "@/types";

export function CartItem({ line }: { line: ResolvedCartLine }) {
  const { t, l, lang } = useLanguage();
  const { increment, decrement, removeItem } = useCart();
  const { product, quantity, lineTotal } = line;
  const name = l(product.name);
  const image = images[product.image];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24, transition: { duration: 0.3 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 border-b border-line py-5"
    >
      <div className="relative h-[6.5rem] w-[5.25rem] shrink-0 overflow-hidden bg-parchment">
        <SafeImage src={image.src} alt={l(image.alt)} fill sizes="6rem" quality={70} className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.08rem] leading-snug text-forest">{name}</p>
            <p className="text-[0.8rem] text-earth/80">
              {l(product.weight)} · {formatPrice(product.price, lang)} {t.cart.each}
            </p>
          </div>
          <p className="shrink-0 font-display text-[1.05rem] text-forest">{formatPrice(lineTotal, lang)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div className="flex items-center gap-2">
            <QuantitySelector
              size="sm"
              value={quantity}
              lang={lang}
              onDecrease={() => decrement(product.id)}
              onIncrease={() => increment(product.id)}
              decreaseLabel={t.cart.decrease(name)}
              increaseLabel={t.cart.increase(name)}
              valueLabel={t.cart.quantityOf(name)}
            />
            {quantity >= MAX_QUANTITY && (
              <span className="text-[0.72rem] text-earth/70">{t.cart.maxReached(localizeDigits(MAX_QUANTITY, lang))}</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            aria-label={t.cart.remove(name)}
            className="inline-flex h-9 items-center gap-1.5 px-1 text-[0.8rem] text-earth/75 transition-colors hover:text-rust"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span aria-hidden="true">{t.cart.removeShort}</span>
          </button>
        </div>
      </div>
    </motion.li>
  );
}
