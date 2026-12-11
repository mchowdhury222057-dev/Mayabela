export type Lang = "bn" | "en";

/** A piece of copy available in both site languages. */
export interface LocalizedString {
  bn: string;
  en: string;
}

export type ProductCategory = "liquor" | "green-floral" | "gift";
export type CategoryFilter = "all" | ProductCategory;

export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  name: LocalizedString;
  /** One-line tasting notes shown on the card. */
  notes: LocalizedString;
  description: LocalizedString;
  origin: LocalizedString;
  weight: LocalizedString;
  /** Price in Bangladeshi Taka (whole taka). */
  price: number;
  /** Key into the centralized image registry. */
  image: ImageKey;
  brewing: {
    /** Water temperature in °C. */
    temperature: number;
    /** Steeping time range in minutes. */
    minutes: [number, number];
  };
}

export interface CartLine {
  productId: string;
  quantity: number;
}

/** A cart line joined with its product, as rendered in the UI. */
export interface ResolvedCartLine extends CartLine {
  product: Product;
  lineTotal: number;
}

export type PaymentPreference = "cod" | "bkash" | "nagad" | "sslcommerz";

export interface CheckoutFormValues {
  fullName: string;
  phone: string;
  address: string;
  email: string;
  note: string;
}

export type CheckoutField = keyof CheckoutFormValues;
export type ValidationErrorCode =
  | "required"
  | "nameShort"
  | "phoneInvalid"
  | "addressShort"
  | "emailInvalid"
  | "noteLong";
export type CheckoutErrors = Partial<Record<CheckoutField, ValidationErrorCode>>;

export interface OrderInquiryItem {
  productId: string;
  name: LocalizedString;
  weight: LocalizedString;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderInquiry {
  reference: string;
  createdAt: string;
  customer: CheckoutFormValues;
  paymentPreference: PaymentPreference;
  items: OrderInquiryItem[];
  totalQuantity: number;
  subtotal: number;
}

export type ImageKey =
  | "hero"
  | "story"
  | "ritual"
  | "banner"
  | "morningGold"
  | "sylhetAroma"
  | "highlandGreen"
  | "jasmineWhisper"
  | "afternoonBlend"
  | "giftBox";

export interface ImageAsset {
  src: string;
  alt: LocalizedString;
}
