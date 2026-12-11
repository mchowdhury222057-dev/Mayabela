import { productById } from "@/data/products";
import type { CartLine, ResolvedCartLine } from "@/types";

export const CART_STORAGE_KEY = "mayabela.cart.v1";
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 20;

/** Clamp any value to a valid whole quantity. */
export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
}

/**
 * Turn untrusted stored data into valid cart lines: unknown products are
 * dropped, quantities clamped, and duplicate lines merged.
 */
export function sanitizeCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, number>();
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) continue;
    const { productId, quantity } = entry as Record<string, unknown>;
    if (typeof productId !== "string" || !productById.has(productId)) continue;
    if (typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 1) continue;
    merged.set(productId, clampQuantity((merged.get(productId) ?? 0) + quantity));
  }
  return Array.from(merged, ([productId, quantity]) => ({ productId, quantity }));
}

export function parseStoredCart(json: string | null): CartLine[] {
  if (!json) return [];
  try {
    return sanitizeCart(JSON.parse(json));
  } catch {
    return [];
  }
}

/** Join lines with current catalogue data (prices are never read from storage). */
export function resolveCartLines(lines: CartLine[]): ResolvedCartLine[] {
  const resolved: ResolvedCartLine[] = [];
  for (const line of lines) {
    const product = productById.get(line.productId);
    if (!product) continue;
    resolved.push({ ...line, product, lineTotal: product.price * line.quantity });
  }
  return resolved;
}

export const cartSubtotal = (lines: ResolvedCartLine[]): number =>
  lines.reduce((sum, line) => sum + line.lineTotal, 0);

export const cartQuantity = (lines: CartLine[]): number =>
  lines.reduce((sum, line) => sum + line.quantity, 0);
