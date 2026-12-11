import type { CheckoutErrors, CheckoutFormValues, ValidationErrorCode } from "@/types";
import { toAsciiDigits } from "./utils";

/** Bangladeshi mobile: 01[3-9]XXXXXXXX, optionally prefixed with 88 / +88. */
const BD_MOBILE = /^(?:\+?88)?01[3-9]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = {
  nameMin: 2,
  addressMin: 10,
  noteMax: 500,
} as const;

/** Strip spaces, dashes, dots and brackets and convert Bengali digits. */
export function normalizePhone(raw: string): string {
  return toAsciiDigits(raw).replace(/[\s\-().]/g, "");
}

export function isValidBdPhone(raw: string): boolean {
  return BD_MOBILE.test(normalizePhone(raw));
}

export function isValidEmail(raw: string): boolean {
  return EMAIL.test(raw.trim());
}

export function validateCheckoutField(
  field: keyof CheckoutFormValues,
  values: CheckoutFormValues,
): ValidationErrorCode | undefined {
  const value = values[field].trim();
  switch (field) {
    case "fullName":
      if (!value) return "required";
      if (value.length < LIMITS.nameMin) return "nameShort";
      return undefined;
    case "phone":
      if (!value) return "required";
      if (!isValidBdPhone(value)) return "phoneInvalid";
      return undefined;
    case "address":
      if (!value) return "required";
      if (value.length < LIMITS.addressMin) return "addressShort";
      return undefined;
    case "email":
      if (value && !isValidEmail(value)) return "emailInvalid";
      return undefined;
    case "note":
      if (value.length > LIMITS.noteMax) return "noteLong";
      return undefined;
  }
}

export function validateCheckout(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {};
  (Object.keys(values) as (keyof CheckoutFormValues)[]).forEach((field) => {
    const error = validateCheckoutField(field, values);
    if (error) errors[field] = error;
  });
  return errors;
}

export const hasErrors = (errors: CheckoutErrors): boolean =>
  Object.values(errors).some(Boolean);
