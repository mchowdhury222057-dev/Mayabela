import type { Lang, LocalizedString } from "@/types";

type ClassValue = string | false | null | undefined;

/** Join class names, skipping falsy values. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Replace ASCII digits with Bengali digits. */
export function toBengaliDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/** Replace Bengali digits with ASCII digits (for parsing user input). */
export function toAsciiDigits(input: string): string {
  return input.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

/** Render digits in the script of the active language. */
export function localizeDigits(input: string | number, lang: Lang): string {
  return lang === "bn" ? toBengaliDigits(input) : String(input);
}

/** Pick the copy for the active language. */
export function pick(value: LocalizedString, lang: Lang): string {
  return value[lang];
}

/**
 * Generate a human-friendly temporary order reference, e.g. MB-261211-7KQ4.
 * Must only be called from event handlers (it reads the clock and randomness).
 */
export function createOrderReference(now: Date = new Date()): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `MB-${yy}${mm}${dd}-${suffix}`;
}
