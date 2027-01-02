"use client";

import { useLiveProduct } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import { formatIDR } from "@/lib/utils";

export function LivePrice({ product }: { product: Product }) {
  return <p className="text-lg tabular-nums">{formatIDR(useLiveProduct(product).price)}</p>;
}

export function LiveBadges({ product }: { product: Product }) {
  return useLiveProduct(product).badges.map((badge) => (
    <span key={badge} className="bg-sand px-3 py-1 text-xs font-medium">
      {badge}
    </span>
  ));
}
