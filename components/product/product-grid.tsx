"use client";

import { Reveal } from "@/components/motion/reveal";
import { useLiveProducts } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function ProductGrid({
  products: base,
  priorityCount = 0,
}: {
  products: Product[];
  priorityCount?: number;
}) {
  const products = useLiveProducts(base);
  return (
    <ul className="product-grid">
      {products.map((product, i) => (
        <li key={product.id}>
          <Reveal delay={(i % 4) * 0.07}>
            <ProductCard product={product} priority={i < priorityCount} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
