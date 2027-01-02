import { SHIPPING_METHODS, zoneFor, type PromoCode, type Zone } from "@/data/commerce";
import { liveProductById } from "@/lib/catalogue";
import { promoStore } from "@/lib/promos";
import type { CartLine, OrderTotals, ShippingMethodId } from "@/lib/types";
import { formatIDR } from "@/lib/utils";

export const subtotalOf = (lines: CartLine[]) =>
  lines.reduce((sum, l) => sum + (liveProductById(l.productId)?.price ?? 0) * l.quantity, 0);

export type PromoResult = { ok: true; promo: PromoCode } | { ok: false; message: string };

export function checkPromo(input: string, subtotal: number): PromoResult {
  const code = input.trim().toUpperCase();
  if (!code) return { ok: false, message: "Enter a promo code." };
  const promo = promoStore.get().find((p) => p.active && p.code === code);
  if (!promo) return { ok: false, message: `“${code}” isn’t one of our codes.` };
  if (subtotal < promo.minimum) {
    return { ok: false, message: `${code} applies to orders over ${formatIDR(promo.minimum)}.` };
  }
  return { ok: true, promo };
}

export function shippingFee(method: ShippingMethodId, zone: Zone) {
  return SHIPPING_METHODS.find((m) => m.id === method)?.fee[zone] ?? 0;
}

/**
 * The single source of truth for order arithmetic, shared by the bag, the
 * checkout and the stored order. A promo below its minimum simply stops applying.
 */
export function computeTotals(
  lines: CartLine[],
  promoCode: string | null,
  method: ShippingMethodId = "regular",
  zone: Zone = "jabodetabek",
): OrderTotals & { promo: PromoCode | null } {
  const subtotal = subtotalOf(lines);
  const checked = promoCode ? checkPromo(promoCode, subtotal) : null;
  const promo = checked?.ok ? checked.promo : null;

  let discount = 0;
  if (promo?.type === "percent") discount = Math.round((subtotal * promo.value) / 100);
  if (promo?.type === "amount") discount = Math.min(promo.value, subtotal);

  const free = lines.length === 0 || promo?.type === "shipping";
  const shipping = free ? 0 : shippingFee(method, zone);
  return { subtotal, discount, shipping, total: subtotal - discount + shipping, promo };
}

export { zoneFor };
