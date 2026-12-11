"use client";

import { Clock3, Leaf, MapPin, Scale, Thermometer } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CloseButton, Modal } from "@/components/ui/Modal";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { SafeImage } from "@/components/ui/SafeImage";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { categoryLabels } from "@/data/products";
import { images } from "@/data/images";
import { clampQuantity } from "@/lib/cart";
import { formatPrice } from "@/lib/currency";
import { localizeDigits } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductQuickViewProps {
  /** Kept after closing so the exit animation still shows the product. */
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function ProductQuickView({ product, open, onClose }: ProductQuickViewProps) {
  return (
    <Modal open={open && product !== null} onClose={onClose} labelledBy="quickview-title" describedBy="quickview-desc" size="xl">
      {product && <QuickViewContent key={product.id} product={product} onClose={onClose} />}
    </Modal>
  );
}

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3.5 border-t border-line py-3.5">
      <span className="mt-1 text-gold" aria-hidden="true">
        {icon}
      </span>
      <div>
        <dt className="text-[0.8rem] text-earth/80">{label}</dt>
        <dd className="text-[0.98rem] text-ink/90">{children}</dd>
      </div>
    </div>
  );
}

function QuickViewContent({ product, onClose }: { product: Product; onClose: () => void }) {
  const { t, l, lang } = useLanguage();
  const { addItem } = useCart();
  const { showAddedToast } = useShopUI();
  const [quantity, setQuantity] = useState(1);

  const name = l(product.name);
  const altName = lang === "bn" ? product.name.en : product.name.bn;
  const image = images[product.image];
  const [minFrom, minTo] = product.brewing.minutes;
  const iconProps = { className: "h-[1.1rem] w-[1.1rem]", strokeWidth: 1.4 };

  const handleAdd = () => {
    addItem(product.id, quantity);
    showAddedToast(product.id);
    onClose();
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="relative aspect-[16/11] overflow-hidden bg-parchment md:aspect-auto md:min-h-[38rem]">
        <SafeImage
          src={image.src}
          alt={l(image.alt)}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          quality={80}
          className="object-cover sepia-[0.1] saturate-[0.9]"
        />
        <div aria-hidden="true" className="absolute inset-4 border border-ivory/40" />
      </div>

      <div className="relative flex flex-col p-6 sm:p-10">
        <CloseButton onClick={onClose} label={t.common.close} className="absolute right-4 top-4 bg-ivory sm:right-6 sm:top-6" />

        <p className="eyebrow pr-14 text-earth/80">{l(categoryLabels[product.category])}</p>
        <h2 id="quickview-title" className="display-section mt-3 pr-10 !text-[calc(clamp(1.9rem,3.2vw,2.6rem)*var(--heading-scale))] text-forest">
          {name}
        </h2>
        <p lang={lang === "bn" ? "en" : "bn"} className="accent-italic mt-1 text-xl text-earth">
          {altName}
        </p>

        <p className="mt-5 font-display text-[1.6rem] text-forest">{formatPrice(product.price, lang)}</p>

        <p id="quickview-desc" className="mt-5 text-[1rem] leading-[1.85] text-ink/80">
          {l(product.description)}
        </p>

        <dl className="mt-7 grid border-b border-line sm:grid-cols-2 sm:gap-x-8">
          <Detail icon={<Leaf {...iconProps} />} label={t.product.tasting}>
            {l(product.notes)}
          </Detail>
          <Detail icon={<MapPin {...iconProps} />} label={t.product.origin}>
            {l(product.origin)}
          </Detail>
          <Detail icon={<Thermometer {...iconProps} />} label={t.product.temperature}>
            {t.product.celsius(localizeDigits(product.brewing.temperature, lang))}
          </Detail>
          <Detail icon={<Clock3 {...iconProps} />} label={t.product.time}>
            {t.product.minutes(localizeDigits(minFrom, lang), localizeDigits(minTo, lang))}
          </Detail>
          <Detail icon={<Scale {...iconProps} />} label={t.product.weight}>
            {l(product.weight)}
          </Detail>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="text-[0.85rem] text-earth/80" id="quickview-qty-label">
              {t.product.quantity}
            </span>
            <QuantitySelector
              value={quantity}
              lang={lang}
              onDecrease={() => setQuantity((q) => clampQuantity(q - 1))}
              onIncrease={() => setQuantity((q) => clampQuantity(q + 1))}
              decreaseLabel={t.product.decrease}
              increaseLabel={t.product.increase}
              valueLabel={t.product.quantity}
            />
          </div>
          <Button variant="primary" size="md" className="sm:flex-1" onClick={handleAdd}>
            {t.product.addWithTotal(formatPrice(product.price * quantity, lang))}
          </Button>
        </div>
      </div>
    </div>
  );
}
