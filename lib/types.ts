export type CategorySlug = "clothing" | "bags" | "shoes" | "watches" | "accessories" | "fragrance";
export type CollectionSlug = "the-quiet-season" | "atelier-noir" | "objects-of-habit";
export type Badge = "New Arrival" | "Best Seller" | "Limited Edition";

export interface ImageAsset {
  src: string;
  alt: string;
  /** CSS object-position used when the image is cropped. */
  position?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  collection: CollectionSlug;
  /** Whole rupiah. */
  price: number;
  short: string;
  description: string;
  images: ImageAsset[];
  /** The first colour is the one photographed. */
  colors: ColorOption[];
  /** Omitted when the piece comes in one size. */
  sizes?: string[];
  sizeLabel?: string;
  badges: Badge[];
  featured: boolean;
  /** Stock figure, not synchronised with anything. */
  stock: number;
  /** Popularity score, 0 to 100. */
  popularity: number;
  releasedAt: string;
  details: string[];
  specs: [label: string, value: string][];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: ImageAsset;
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  season: string;
  tagline: string;
  story: string[];
  cover: ImageAsset;
  detail: ImageAsset;
}

export interface CartLine {
  key: string;
  productId: string;
  color: string;
  size: string | null;
  quantity: number;
}

export type ShippingMethodId = "regular" | "express" | "same-day";
export type PaymentMethodId = "qris" | "virtual-account" | "e-wallet" | "cod";

export interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  notes: string;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface OrderItem extends CartLine {
  name: string;
  unitPrice: number;
}

export type OrderStatus =
  | "Awaiting payment"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order extends OrderTotals {
  number: string;
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  promoCode: string | null;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  customer: CheckoutForm;
  tracking?: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  since: string;
}
