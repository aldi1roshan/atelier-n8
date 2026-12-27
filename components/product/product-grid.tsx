import { Reveal } from "@/components/motion/reveal";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

export function ProductGrid({
  products,
  priorityCount = 0,
}: {
  products: Product[];
  priorityCount?: number;
}) {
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
