"use client";

import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { CloseButton } from "@/components/ui/Modal";
import { Divider } from "@/components/ui/Ornament";
import { useLanguage } from "@/context/LanguageContext";
import { formatNumber, formatPrice } from "@/lib/currency";
import { localizeDigits } from "@/lib/utils";
import type { OrderInquiry } from "@/types";

export function OrderConfirmation({ order, onClose }: { order: OrderInquiry; onClose: () => void }) {
  const { t, l, lang } = useLanguage();
  const { customer } = order;
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The dialog previously showed the (taller) form: start at the top and
  // move focus to the heading so the result is announced.
  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;
    const dialog = title.closest<HTMLElement>("[role='dialog']");
    dialog?.scrollTo({ top: 0 });
    dialog?.parentElement?.scrollTo({ top: 0 });
    title.focus({ preventScroll: true });
  }, []);

  const details: { label: string; value: string; latin?: boolean }[] = [
    { label: t.checkout.fullName, value: customer.fullName },
    { label: t.checkout.phone, value: localizeDigits(customer.phone, lang) },
    { label: t.checkout.address, value: customer.address },
    ...(customer.email ? [{ label: t.checkout.email, value: customer.email, latin: true }] : []),
    ...(customer.note ? [{ label: t.confirmation.noteLabel, value: customer.note }] : []),
    { label: t.confirmation.payment, value: t.checkout.payment[order.paymentPreference] },
  ];

  return (
    <div className="relative p-6 sm:p-10">
      <CloseButton onClick={onClose} label={t.common.close} className="absolute right-4 top-4 sm:right-6 sm:top-6" />

      <div className="text-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-gold/10 text-forest"
        >
          <Check className="h-7 w-7" strokeWidth={1.4} aria-hidden="true" />
        </motion.span>
        <h2 ref={titleRef} tabIndex={-1} id="confirmation-title" className="mt-6 outline-none font-display text-[calc(2rem*var(--heading-scale))] leading-tight text-forest">
          {t.confirmation.title(customer.fullName)}
        </h2>
        <p className="mt-2 text-earth">{t.confirmation.subtitle}</p>

        <div className="mx-auto mt-6 inline-flex flex-col items-center border border-dashed border-gold/70 bg-parchment/70 px-6 py-3">
          <span className="text-[0.75rem] text-earth/80">{t.confirmation.reference}</span>
          <span lang="en" className="font-mono text-lg tracking-[0.12em] text-forest">
            {order.reference}
          </span>
        </div>
      </div>

      <div
        role="note"
        aria-labelledby="confirmation-disclaimer-title"
        className="mt-8 flex gap-3 border border-earth/20 bg-parchment px-5 py-4 text-[0.88rem] leading-relaxed text-earth"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-earth" strokeWidth={1.6} aria-hidden="true" />
        <p>
          <strong id="confirmation-disclaimer-title" className="font-medium text-forest">
            {t.confirmation.disclaimerTitle}:
          </strong>{" "}
          {t.confirmation.disclaimer}
        </p>
      </div>

      <Divider className="my-8 justify-center" />

      <div className="grid gap-8 sm:grid-cols-2">
        <section aria-labelledby="confirmation-customer">
          <h3 id="confirmation-customer" className="eyebrow text-earth/80">
            {t.confirmation.customer}
          </h3>
          <dl className="mt-4 space-y-3 text-[0.94rem]">
            {details.map((row) => (
              <div key={row.label}>
                <dt className="text-[0.78rem] text-earth/75">{row.label}</dt>
                <dd lang={row.latin ? "en" : undefined} className="whitespace-pre-line break-words text-ink/90">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="confirmation-items">
          <h3 id="confirmation-items" className="eyebrow text-earth/80">
            {t.confirmation.items}
          </h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-baseline justify-between gap-3 py-3 text-[0.94rem]">
                <span>
                  <span className="text-forest">{l(item.name)}</span>
                  <span className="block text-[0.78rem] text-earth/80">
                    {l(item.weight)} · {formatPrice(item.unitPrice, lang)} × {formatNumber(item.quantity, lang)}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-forest">{formatPrice(item.lineTotal, lang)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1.5 text-[0.94rem]">
            <div className="flex justify-between text-earth">
              <dt>{t.cart.totalQuantity}</dt>
              <dd>{formatNumber(order.totalQuantity, lang)}</dd>
            </div>
            <div className="flex items-baseline justify-between">
              <dt className="text-forest">{t.confirmation.total}</dt>
              <dd className="font-display text-[1.6rem] text-forest">{formatPrice(order.subtotal, lang)}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-10 flex justify-center">
        <Button variant="primary" size="lg" onClick={onClose} className="min-w-48">
          {t.confirmation.done}
        </Button>
      </div>
    </div>
  );
}
