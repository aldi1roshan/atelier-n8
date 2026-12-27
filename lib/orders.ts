import { PAYMENT_METHODS, SHIPPING_METHODS } from "@/data/commerce";
import { getProductById } from "@/data/products";
import type { CartLine, Order, OrderItem, PaymentMethodId, ShippingMethodId } from "@/lib/types";

export const toOrderItems = (lines: CartLine[]): OrderItem[] =>
  lines.flatMap((line) => {
    const product = getProductById(line.productId);
    return product ? [{ ...line, name: product.name, unitPrice: product.price }] : [];
  });

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** e.g. "DEMO-A8-261227-K4TX". The prefix keeps it from passing for a real order. */
export function createOrderNumber(now = new Date()) {
  const date = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("");
  const suffix = Array.from(
    crypto.getRandomValues(new Uint8Array(4)),
    (byte) => ALPHABET[byte % ALPHABET.length],
  ).join("");
  return `DEMO-A8-${date}-${suffix}`;
}

export const shippingName = (id: ShippingMethodId) =>
  SHIPPING_METHODS.find((s) => s.id === id)?.name ?? "Delivery";
export const paymentName = (id: PaymentMethodId) =>
  PAYMENT_METHODS.find((p) => p.id === id)?.name ?? "Demo payment";

export const orderPieces = (order: Order) =>
  order.items.reduce((sum, item) => sum + item.quantity, 0);
