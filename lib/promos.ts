"use client";

import { PROMO_CODES, type PromoCode } from "@/data/commerce";
import { createPersistentStore } from "@/lib/persistent-store";
import { formatIDR } from "@/lib/utils";

export type Promo = PromoCode & { active: boolean };

const INITIAL: Promo[] = PROMO_CODES.map((p) => ({ ...p, active: true }));

/** Codes the bag accepts. The admin adds, pauses and removes them. */
export const promoStore = createPersistentStore<Promo[]>("promos", INITIAL, (raw) =>
  Array.isArray(raw) ? (raw as Promo[]).filter((p) => typeof p?.code === "string") : INITIAL,
);

export function promoLabel(promo: PromoCode) {
  const benefit =
    promo.type === "percent"
      ? `${promo.value}% off`
      : promo.type === "amount"
        ? `${formatIDR(promo.value)} off`
        : "Complimentary delivery";
  return promo.minimum > 0 ? `${benefit} orders over ${formatIDR(promo.minimum)}` : benefit;
}
