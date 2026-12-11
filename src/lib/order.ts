import type {
  CheckoutFormValues,
  OrderInquiry,
  PaymentPreference,
  ResolvedCartLine,
} from "@/types";
import { cartQuantity, cartSubtotal } from "./cart";
import { normalizePhone } from "./validation";
import { createOrderReference } from "./utils";

/** Payment options shown at checkout. Only "cod" is selectable in this demo. */
export const PAYMENT_OPTIONS: { id: PaymentPreference; available: boolean }[] = [
  { id: "cod", available: true },
  { id: "bkash", available: false },
  { id: "nagad", available: false },
  { id: "sslcommerz", available: false },
];

export function buildOrderInquiry(
  values: CheckoutFormValues,
  lines: ResolvedCartLine[],
  paymentPreference: PaymentPreference,
): OrderInquiry {
  return {
    reference: createOrderReference(),
    createdAt: new Date().toISOString(),
    customer: {
      fullName: values.fullName.trim(),
      phone: normalizePhone(values.phone),
      address: values.address.trim(),
      email: values.email.trim(),
      note: values.note.trim(),
    },
    paymentPreference,
    items: lines.map(({ product, quantity, lineTotal }) => ({
      productId: product.id,
      name: product.name,
      weight: product.weight,
      unitPrice: product.price,
      quantity,
      lineTotal,
    })),
    totalQuantity: cartQuantity(lines),
    subtotal: cartSubtotal(lines),
  };
}

/**
 * Integration seam for a real order pipeline.
 *
 * DEMO: nothing is transmitted — the inquiry only exists in the browser.
 * To go live, replace the body with a POST to your backend (e.g. /api/orders),
 * persist it in a database, and hand off to a payment provider such as bKash,
 * Nagad or SSLCommerz from the server. None of these are integrated today.
 */
export async function submitOrderInquiry(order: OrderInquiry): Promise<OrderInquiry> {
  return order;
}
