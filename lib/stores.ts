"use client";

import { getProductById } from "@/data/products";
import { liveProductById, moveStock } from "@/lib/catalogue";
import { createPersistentStore } from "@/lib/persistent-store";
import type {
  CartLine,
  CheckoutForm,
  Customer,
  Order,
  PaymentMethodId,
  ShippingMethodId,
} from "@/lib/types";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const knownIds = (raw: unknown): string[] =>
  Array.isArray(raw)
    ? raw.filter((id): id is string => typeof id === "string" && !!getProductById(id))
    : [];

/* ------------------------------------------------------------------ Cart */

export interface CartState {
  lines: CartLine[];
  promoCode: string | null;
}

const EMPTY_CART: CartState = { lines: [], promoCode: null };

export const cartStore = createPersistentStore<CartState>("cart", EMPTY_CART, (raw) => {
  if (!isRecord(raw) || !Array.isArray(raw.lines)) return EMPTY_CART;
  const lines = (raw.lines as CartLine[]).filter(
    (line) => isRecord(line) && getProductById(line.productId) && line.quantity > 0,
  );
  return { lines, promoCode: typeof raw.promoCode === "string" ? raw.promoCode : null };
});

const lineKey = (productId: string, color: string, size: string | null) =>
  [productId, color, size ?? "one-size"].join("|");

/** Units of a product already in the bag, across every variant. */
export const unitsInCart = (lines: CartLine[], productId: string) =>
  lines.reduce((sum, l) => (l.productId === productId ? sum + l.quantity : sum), 0);

/** Adds to the bag, never past stock. Returns the number of units added. */
export function addToCart(input: Omit<CartLine, "key">): number {
  const product = liveProductById(input.productId);
  if (!product || product.hidden) return 0;
  const room = product.stock - unitsInCart(cartStore.get().lines, product.id);
  const added = Math.max(0, Math.min(room, input.quantity));
  if (added === 0) return 0;
  const key = lineKey(input.productId, input.color, input.size);
  cartStore.set((cart) => {
    const exists = cart.lines.some((l) => l.key === key);
    return {
      ...cart,
      lines: exists
        ? cart.lines.map((l) => (l.key === key ? { ...l, quantity: l.quantity + added } : l))
        : [...cart.lines, { ...input, key, quantity: added }],
    };
  });
  return added;
}

export function setLineQuantity(key: string, quantity: number) {
  cartStore.set((cart) => {
    const line = cart.lines.find((l) => l.key === key);
    const product = line && liveProductById(line.productId);
    if (!line || !product) return cart;
    const room = product.stock - (unitsInCart(cart.lines, product.id) - line.quantity);
    const next = Math.max(1, Math.min(room, quantity));
    return { ...cart, lines: cart.lines.map((l) => (l.key === key ? { ...l, quantity: next } : l)) };
  });
}

export const removeLine = (key: string) =>
  cartStore.set((cart) => ({ ...cart, lines: cart.lines.filter((l) => l.key !== key) }));

export const restoreLine = (line: CartLine) => addToCart(line);

export const setPromoCode = (promoCode: string | null) =>
  cartStore.set((cart) => ({ ...cart, promoCode }));

export const clearCart = () => cartStore.reset();

/* ----------------------------------------------- Wishlist, recently viewed */

export const wishlistStore = createPersistentStore<string[]>("wishlist", [], knownIds);

/** Returns true when the product is now saved. */
export function toggleWishlist(productId: string): boolean {
  const saved = wishlistStore.get().includes(productId);
  wishlistStore.set((ids) => (saved ? ids.filter((id) => id !== productId) : [productId, ...ids]));
  return !saved;
}

export const recentStore = createPersistentStore<string[]>("recently-viewed", [], knownIds);

export const recordView = (productId: string) =>
  recentStore.set((ids) =>
    ids[0] === productId ? ids : [productId, ...ids.filter((id) => id !== productId)].slice(0, 9),
  );

/* -------------------------------------------------------------- Checkout */

export interface CheckoutDraft {
  form: CheckoutForm;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId | null;
}

export const EMPTY_FORM: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  street: "",
  province: "",
  city: "",
  district: "",
  postalCode: "",
  notes: "",
};

const EMPTY_DRAFT: CheckoutDraft = {
  form: EMPTY_FORM,
  shippingMethod: "regular",
  paymentMethod: null,
};

export const checkoutStore = createPersistentStore<CheckoutDraft>("checkout", EMPTY_DRAFT, (raw) =>
  isRecord(raw)
    ? {
        ...EMPTY_DRAFT,
        ...raw,
        form: { ...EMPTY_FORM, ...(isRecord(raw.form) ? raw.form : {}) },
      }
    : EMPTY_DRAFT,
);

/* ---------------------------------------------------------------- Orders */

/** Early versions of the site numbered orders "DEMO-…". Those are dropped on load. */
const isLegacyNumber = (number: unknown) => String(number).startsWith("DEMO-");

/** The order waiting on the payment screen. */
export const pendingOrderStore = createPersistentStore<Order | null>("pending-order", null, (raw) =>
  isRecord(raw) && typeof raw.number === "string" && !isLegacyNumber(raw.number) ? (raw as unknown as Order) : null,
);

export const ordersStore = createPersistentStore<Order[]>("orders", [], (raw) =>
  Array.isArray(raw) ? (raw as Order[]).filter((o) => isRecord(o) && Array.isArray(o.items) && !isLegacyNumber(o.number)) : [],
);

/** Files the pending order as confirmed and empties the bag. Nothing is charged. */
export function confirmPendingOrder(): Order | null {
  const pending = pendingOrderStore.get();
  if (!pending) return null;
  const order: Order = { ...pending, status: "Confirmed" };
  ordersStore.set((orders) => [order, ...orders.filter((o) => o.number !== order.number)]);
  order.items.forEach((item) =>
    moveStock(item.productId, -item.quantity, `Order ${order.number}`, "Online store"),
  );
  pendingOrderStore.reset();
  clearCart();
  checkoutStore.set((draft) => ({ ...draft, paymentMethod: null }));
  return order;
}

/* --------------------------------------------------------------- Account */

export const customerStore = createPersistentStore<Customer | null>("customer", null, (raw) =>
  isRecord(raw) && typeof raw.name === "string" ? (raw as unknown as Customer) : null,
);
