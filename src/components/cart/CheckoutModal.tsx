"use client";

import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CloseButton } from "@/components/ui/Modal";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useShopUI } from "@/context/ShopUIContext";
import { formatNumber, formatPrice } from "@/lib/currency";
import { PAYMENT_OPTIONS, buildOrderInquiry, submitOrderInquiry } from "@/lib/order";
import { hasErrors, validateCheckout } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { CheckoutField, CheckoutFormValues, PaymentPreference } from "@/types";

const EMPTY_FORM: CheckoutFormValues = { fullName: "", phone: "", address: "", email: "", note: "" };
const FIELD_ORDER: CheckoutField[] = ["fullName", "phone", "address", "email", "note"];

interface FieldProps {
  id: string;
  label: string;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}

function Field({ id, label, optionalLabel, hint, error, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline gap-2 text-[0.9rem] text-forest">
        {label}
        {optionalLabel ? (
          <span className="text-[0.78rem] text-earth/70">({optionalLabel})</span>
        ) : (
          <span className="text-gold" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="mt-2">{children(describedBy)}</div>
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-[0.78rem] text-earth/70">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-[0.82rem] text-rust">
          <AlertCircle className="mt-[0.2rem] h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (invalid: boolean) =>
  cn(
    "w-full rounded-[2px] border bg-ivory px-4 text-[1rem] text-ink placeholder:text-earth/45 transition-colors duration-300 focus:outline-none focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-gold/60",
    invalid ? "border-rust/70 bg-rust/[0.03]" : "border-line hover:border-earth/35",
  );

export function CheckoutForm({ onClose }: { onClose: () => void }) {
  const { t, l, lang } = useLanguage();
  const { lines, subtotal, totalQuantity, clear } = useCart();
  const { confirmOrder, openCart, closeCheckout } = useShopUI();
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<CheckoutFormValues>(EMPTY_FORM);
  const [touched, setTouched] = useState<Partial<Record<CheckoutField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [payment, setPayment] = useState<PaymentPreference>("cod");

  const errors = validateCheckout(values);
  const cartEmpty = lines.length === 0;
  const visibleError = (field: CheckoutField) =>
    (submitted || touched[field]) && errors[field] ? t.checkout.errors[errors[field]] : undefined;

  const fieldId = (field: CheckoutField) => `${formId}-${field}`;

  const update = (field: CheckoutField) => (value: string) => setValues((prev) => ({ ...prev, [field]: value }));
  const blur = (field: CheckoutField) => () => setTouched((prev) => ({ ...prev, [field]: true }));

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (cartEmpty) return;
    if (hasErrors(errors)) {
      const first = FIELD_ORDER.find((field) => errors[field]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(first))}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const order = await submitOrderInquiry(buildOrderInquiry(values, lines, payment));
      confirmOrder(order);
      // Cart is cleared only once the (demo) inquiry has been confirmed.
      clear();
    } finally {
      setSubmitting(false);
    }
  };

  const backToBag = () => {
    closeCheckout();
    openCart();
  };

  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr]">
      {/* Form */}
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-earth/80">{t.common.demo}</p>
            <h2 id="checkout-title" className="mt-2 font-display text-[calc(2rem*var(--heading-scale))] leading-tight text-forest">
              {t.checkout.title}
            </h2>
          </div>
          <CloseButton onClick={onClose} label={t.common.close} />
        </div>
        <p id="checkout-desc" className="mt-3 text-[0.95rem] text-earth">
          {t.checkout.intro}
        </p>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 space-y-5" aria-describedby="checkout-desc">
          {submitted && (hasErrors(errors) || cartEmpty) && (
            <div role="alert" className="flex gap-2.5 border border-rust/30 bg-rust/[0.05] px-4 py-3 text-[0.88rem] text-rust">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              {cartEmpty ? t.checkout.emptyCart : t.checkout.formError}
            </div>
          )}

          <fieldset className="space-y-5">
            <legend className="sr-only">{t.checkout.detailsTitle}</legend>
            <Field id={fieldId("fullName")} label={t.checkout.fullName} error={visibleError("fullName")}>
              {(describedBy) => (
                <input
                  id={fieldId("fullName")}
                  type="text"
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={(e) => update("fullName")(e.target.value)}
                  onBlur={blur("fullName")}
                  aria-invalid={Boolean(visibleError("fullName")) || undefined}
                  aria-describedby={describedBy}
                  className={cn(inputClass(Boolean(visibleError("fullName"))), "h-12")}
                />
              )}
            </Field>

            <Field
              id={fieldId("phone")}
              label={t.checkout.phone}
              hint={t.checkout.phoneHint}
              error={visibleError("phone")}
            >
              {(describedBy) => (
                <input
                  id={fieldId("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => update("phone")(e.target.value)}
                  onBlur={blur("phone")}
                  aria-invalid={Boolean(visibleError("phone")) || undefined}
                  aria-describedby={describedBy}
                  className={cn(inputClass(Boolean(visibleError("phone"))), "h-12")}
                />
              )}
            </Field>

            <Field
              id={fieldId("address")}
              label={t.checkout.address}
              hint={t.checkout.addressHint}
              error={visibleError("address")}
            >
              {(describedBy) => (
                <textarea
                  id={fieldId("address")}
                  rows={3}
                  autoComplete="street-address"
                  required
                  value={values.address}
                  onChange={(e) => update("address")(e.target.value)}
                  onBlur={blur("address")}
                  aria-invalid={Boolean(visibleError("address")) || undefined}
                  aria-describedby={describedBy}
                  className={cn(inputClass(Boolean(visibleError("address"))), "resize-y py-3")}
                />
              )}
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id={fieldId("email")}
                label={t.checkout.email}
                optionalLabel={t.common.optional}
                error={visibleError("email")}
              >
                {(describedBy) => (
                  <input
                    id={fieldId("email")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => update("email")(e.target.value)}
                    onBlur={blur("email")}
                    aria-invalid={Boolean(visibleError("email")) || undefined}
                    aria-describedby={describedBy}
                    className={cn(inputClass(Boolean(visibleError("email"))), "h-12")}
                  />
                )}
              </Field>
              <Field
                id={fieldId("note")}
                label={t.checkout.note}
                optionalLabel={t.common.optional}
                error={visibleError("note")}
              >
                {(describedBy) => (
                  <input
                    id={fieldId("note")}
                    type="text"
                    maxLength={600}
                    placeholder={t.checkout.notePlaceholder}
                    value={values.note}
                    onChange={(e) => update("note")(e.target.value)}
                    onBlur={blur("note")}
                    aria-invalid={Boolean(visibleError("note")) || undefined}
                    aria-describedby={describedBy}
                    className={cn(inputClass(Boolean(visibleError("note"))), "h-12")}
                  />
                )}
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-[0.9rem] text-forest">{t.checkout.paymentTitle}</legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((option) => {
                const checked = payment === option.id;
                return (
                  <label
                    key={option.id}
                    className={cn(
                      "flex items-center justify-between gap-3 border px-4 py-3 text-[0.92rem] transition-colors duration-300",
                      option.available ? "cursor-pointer" : "cursor-not-allowed opacity-60",
                      checked ? "border-forest bg-forest/[0.04] text-forest" : "border-line text-ink/80",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name={`${formId}-payment`}
                        value={option.id}
                        checked={checked}
                        disabled={!option.available}
                        onChange={() => setPayment(option.id)}
                        className="h-4 w-4 accent-forest"
                      />
                      {t.checkout.payment[option.id]}
                    </span>
                    {!option.available && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-[0.7rem] text-earth/80">
                        {t.checkout.comingSoon}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-earth/70">
              <Lock className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              {t.checkout.paymentNote}
            </p>
          </fieldset>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={backToBag}
              className="inline-flex items-center gap-2 py-2 text-[0.92rem] text-forest/80 hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {t.checkout.back}
            </button>
            <Button type="submit" variant="primary" size="lg" disabled={cartEmpty || submitting} aria-disabled={cartEmpty || submitting}>
              {submitting ? t.checkout.submitting : t.checkout.submit}
            </Button>
          </div>
        </form>
      </div>

      {/* Summary */}
      <aside
        aria-labelledby="checkout-summary-title"
        className="border-t border-line bg-parchment p-6 sm:p-10 lg:border-l lg:border-t-0"
      >
        <h3 id="checkout-summary-title" className="font-display text-[calc(1.35rem*var(--heading-scale))] text-forest">
          {t.checkout.summaryTitle}
        </h3>
        {cartEmpty ? (
          <p className="mt-6 text-[0.95rem] text-earth">{t.cart.empty}</p>
        ) : (
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {lines.map(({ product, quantity, lineTotal }) => (
              <li key={product.id} className="flex items-baseline justify-between gap-4 py-3.5 text-[0.95rem]">
                <span className="min-w-0">
                  <span className="text-forest">{l(product.name)}</span>
                  <span className="block text-[0.8rem] text-earth/80">
                    {l(product.weight)} × {formatNumber(quantity, lang)}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-forest">{formatPrice(lineTotal, lang)}</span>
              </li>
            ))}
          </ul>
        )}
        <dl className="mt-5 space-y-2 text-[0.95rem]">
          <div className="flex justify-between text-earth">
            <dt>{t.cart.totalQuantity}</dt>
            <dd>{formatNumber(totalQuantity, lang)}</dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="text-forest">{t.checkout.total}</dt>
            <dd className="font-display text-[1.7rem] text-forest">{formatPrice(subtotal, lang)}</dd>
          </div>
        </dl>
        <p className="mt-2 text-[0.78rem] text-earth/75">{t.cart.deliveryNote}</p>
      </aside>
    </div>
  );
}
