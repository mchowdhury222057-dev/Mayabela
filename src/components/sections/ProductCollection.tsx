"use client";

import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/products/CategoryFilter";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductQuickView } from "@/components/products/ProductQuickView";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { filterProducts } from "@/data/products";
import { localizeDigits } from "@/lib/utils";
import type { CategoryFilter as CategoryFilterId, Product } from "@/types";

export function ProductCollection() {
  const { t, lang } = useLanguage();
  const [category, setCategory] = useState<CategoryFilterId>("all");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const visible = useMemo(() => filterProducts(category), [category]);

  return (
    <section
      id="collection"
      aria-labelledby="collection-title"
      className="relative border-t border-line bg-[linear-gradient(180deg,var(--color-ivory)_0%,#f3eee3_100%)] py-24 sm:py-32"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="collection-title"
            eyebrow={t.collection.eyebrow}
            title={t.collection.title}
            subtitle={t.collection.subtitle}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-center gap-4">
          <CategoryFilter value={category} onChange={setCategory} controls="product-grid" />
          <p className="text-[0.85rem] text-earth/75" aria-live="polite">
            {t.collection.showing(localizeDigits(visible.length, lang))}
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          <ProductGrid id="product-grid" products={visible} onQuickView={(product) => {
              setQuickView(product);
              setQuickViewOpen(true);
            }} />
        </div>

        <p className="mt-12 text-center text-[0.8rem] text-earth/70">* {t.collection.demoNote}</p>
      </div>

      <ProductQuickView product={quickView} open={quickViewOpen} onClose={() => setQuickViewOpen(false)} />
    </section>
  );
}
