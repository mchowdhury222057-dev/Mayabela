"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { categoryLabels } from "@/data/products";
import { images } from "@/data/images";
import { formatPrice } from "@/lib/currency";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { t, l, lang } = useLanguage();
  const { addItem } = useCart();
  const { showAddedToast } = useShopUI();
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const name = l(product.name);
  const altName = lang === "bn" ? product.name.en : product.name.bn;
  const image = images[product.image];

  const handleAdd = () => {
    addItem(product.id, 1);
    showAddedToast(product.id);
    setJustAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <article
      aria-labelledby={`product-${product.id}-name`}
      className="group/card flex h-full flex-col border border-line bg-parchment transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-poetic)] hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_24px_50px_-34px_rgb(19_38_31/0.45)]"
    >
      <div
        className="relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-parchment-deep"
        onClick={() => onQuickView(product)}
      >
        <SafeImage
          src={image.src}
          alt={l(image.alt)}
          fill
          sizes="(min-width: 1280px) 26rem, (min-width: 640px) 45vw, 92vw"
          quality={75}
          className="object-cover sepia-[0.1] saturate-[0.9] transition-transform duration-[1400ms] ease-[var(--ease-poetic)] group-hover/card:scale-[1.06]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-tealeaf/25 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1 text-[0.74rem] text-forest backdrop-blur-sm">
          {l(categoryLabels[product.category])}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id={`product-${product.id}-name`} className="display-card text-forest">
              {name}
            </h3>
            <p lang={lang === "bn" ? "en" : "bn"} className="accent-italic mt-0.5 text-[1.05rem] text-earth/90">
              {altName}
            </p>
          </div>
          <p className="shrink-0 pt-1 font-display text-[1.25rem] text-forest">{formatPrice(product.price, lang)}</p>
        </div>

        <p className="mt-4 text-[0.95rem] leading-[1.75] text-ink/75">{l(product.notes)}</p>

        <p className="mt-4 flex items-center gap-2 text-[0.85rem] text-earth/85">
          <span className="h-px w-5 bg-gold" aria-hidden="true" />
          {l(product.weight)}
        </p>

        <div className="mt-auto flex items-center gap-2.5 pt-6">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none"
            onClick={() => onQuickView(product)}
            aria-label={t.collection.quickViewLabel(name)}
            aria-haspopup="dialog"
          >
            {t.collection.quickView}
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="flex-[1.4]"
            onClick={handleAdd}
            aria-label={t.collection.addLabel(name)}
          >
            {justAdded ? (
              <Check className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
            )}
            {justAdded ? t.collection.added : t.collection.addToCart}
          </Button>
        </div>
      </div>
    </article>
  );
}
