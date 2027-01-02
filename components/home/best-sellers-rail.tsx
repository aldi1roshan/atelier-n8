"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { PRODUCTS, bestSellers } from "@/data/products";
import { useLiveProducts } from "@/lib/catalogue";

export function BestSellersRail() {
  const rail = useRef<HTMLUListElement>(null);
  const products = bestSellers(useLiveProducts(PRODUCTS)).slice(0, 9);

  const scroll = (direction: 1 | -1) => {
    const el = rail.current;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollBy({
      left: direction * el.clientWidth * 0.7,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  return (
    <section aria-labelledby="best-title" className="bg-sand py-24 lg:py-32">
      <Reveal className="gutter mb-10 flex items-end justify-between gap-6 lg:mb-14">
        <div>
          <h2 id="best-title" className="display text-5xl sm:text-6xl">
            The ones people keep
          </h2>
          <p className="mt-4 max-w-md text-umber">
            Our best sellers, in order. Most have been in the collection for years.{" "}
            <Link href="/best-sellers" className="link-line text-ink">
              View all best sellers
            </Link>
          </p>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <Button variant="outline" size="icon" aria-label="Previous pieces" onClick={() => scroll(-1)}>
            <ArrowLeft />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next pieces" onClick={() => scroll(1)}>
            <ArrowRight />
          </Button>
        </div>
      </Reveal>
      <ul
        ref={rail}
        className="gutter no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto md:scroll-px-10 md:gap-6 xl:scroll-px-14"
      >
        {products.map((product, i) => (
          <li key={product.id} className="w-[68vw] shrink-0 snap-start sm:w-[42vw] lg:w-[25vw]">
            <Reveal delay={Math.min(i, 3) * 0.08}>
              <ProductCard
                product={product}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 42vw, 68vw"
                aspect="aspect-[3/4]"
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
