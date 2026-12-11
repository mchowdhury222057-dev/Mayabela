import type { Lang } from "@/types";
import { localizeDigits } from "./utils";

/**
 * Group an integer using the South Asian (lakh/crore) system used in Bangladesh:
 * 1200 → "1,200", 120000 → "1,20,000".
 * Implemented manually so server and browser output are always identical.
 */
export function groupSouthAsian(value: number): string {
  const negative = value < 0;
  const digits = String(Math.round(Math.abs(value)));
  if (digits.length <= 3) return (negative ? "-" : "") + digits;
  const last3 = digits.slice(-3);
  const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${negative ? "-" : ""}${rest},${last3}`;
}

/** Format a number in the active language's digits with BD grouping. */
export function formatNumber(value: number, lang: Lang): string {
  return localizeDigits(groupSouthAsian(value), lang);
}

/** Format a taka amount, e.g. ৳১,২০০ (bn) or ৳1,200 (en). */
export function formatPrice(amount: number, lang: Lang): string {
  return `৳${formatNumber(amount, lang)}`;
}
