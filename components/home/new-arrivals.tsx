"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import { PRODUCTS, newArrivals } from "@/data/products";
import { useLiveProducts } from "@/lib/catalogue";

/** One large lead piece beside a two-by-two of supporting pieces. */
export function NewArrivals() {
  const all = newArrivals(useLiveProducts(PRODUCTS));
  const lead = all.find((p) => p.slug === "dune-duster-coat") ?? all[0];
  if (!lead) return null;
  const rest = all.filter((p) => p.id !== lead.id && p.stock > 0).slice(0, 4);

  return (
    <section aria-labelledby="new-title" className="gutter py-24 lg:py-36">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-16">
        <h2 id="new-title" className="display text-5xl sm:text-6xl lg:text-7xl">
          New arrivals
        </h2>
        <Link href="/new-arrivals" className="link-line">
          See all new arrivals
        </Link>
      </Reveal>
      <div className="grid gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-2 lg:gap-x-6">
        <Reveal className="h-full">
          <ProductCard
            product={lead}
            sizes="(min-width: 1024px) 47vw, 100vw"
            aspect="aspect-[4/5] lg:aspect-[0.79]"
          />
        </Reveal>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:gap-x-6">
          {rest.map((product, i) => (
            <li key={product.id}>
              <Reveal delay={0.1 + i * 0.07}>
                <ProductCard product={product} sizes="(min-width: 1024px) 23vw, 46vw" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
