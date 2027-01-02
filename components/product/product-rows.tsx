"use client";

import { Reveal } from "@/components/motion/reveal";
import { getProductById } from "@/data/products";
import { useLiveProducts } from "@/lib/catalogue";
import { recentStore } from "@/lib/stores";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

/** A titled row of cards: scrolls sideways on phones, sits on the grid above that. */
export function ProductRow({ title, products: base }: { title: string; products: Product[] }) {
  const products = useLiveProducts(base);
  if (products.length === 0) return null;
  return (
    <section aria-label={title} className="border-t py-20 lg:py-28">
      <Reveal className="gutter">
        <h2 className="display mb-9 text-4xl sm:text-5xl">{title}</h2>
      </Reveal>
      <ul className="gutter no-scrollbar flex snap-x scroll-px-5 gap-3 overflow-x-auto md:grid md:grid-cols-4 md:gap-5 xl:gap-6">
        {products.map((product, i) => (
          <li key={product.id} className="w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
            <Reveal delay={i * 0.07}>
              <ProductCard product={product} sizes="(min-width: 768px) 23vw, 62vw" />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const products = recentStore
    .use()
    .filter((id) => id !== excludeId)
    .map(getProductById)
    .filter((p) => p !== undefined)
    .slice(0, 4);
  return <ProductRow title="Recently viewed" products={products} />;
}
