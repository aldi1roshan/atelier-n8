"use client";

import { Eye } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { useLiveProduct } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import { openQuickView } from "@/lib/ui-store";
import { cn, formatIDR } from "@/lib/utils";
import { WishlistButton } from "./wishlist-button";

interface ProductCardProps {
  product: Product;
  sizes?: string;
  priority?: boolean;
  /** Tailwind aspect class for the image frame. */
  aspect?: string;
  className?: string;
}

export const badgeFor = (product: Product) =>
  product.stock === 0
    ? "Sold out"
    : (product.badges.find((b) => b === "Limited Edition") ?? product.badges[0]);

export function ProductCard({
  product: base,
  sizes = "(min-width: 1280px) 23vw, (min-width: 768px) 31vw, 46vw",
  priority,
  aspect = "aspect-[4/5]",
  className,
}: ProductCardProps) {
  const product = useLiveProduct(base);
  const [first, second] = product.images;
  const badge = badgeFor(product);

  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden bg-sand", aspect)}>
        <Photo
          image={first}
          sizes={sizes}
          priority={priority}
          className="transition-[opacity,transform] duration-[1200ms] group-hover:scale-[1.035]"
        />
        {second && (
          <div
            aria-hidden
            className="absolute inset-0 hidden opacity-0 transition-opacity duration-700 ease-atelier group-hover:opacity-100 [@media(hover:hover)]:block"
          >
            <Photo image={second} sizes={sizes} decorative />
          </div>
        )}
        {badge && (
          <span className="absolute left-0 top-3 bg-ivory px-2.5 py-1 text-2xs font-medium sm:px-3">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-3.5 sm:mt-4">
        <h3 className="font-sans text-[0.9375rem] font-medium leading-snug">
          <Link
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-[1.5px] focus-visible:after:outline-offset-4 focus-visible:after:outline-ink"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm tabular-nums text-umber">{formatIDR(product.price)}</p>
        {product.colors.length > 1 && (
          <ul aria-label="Available colours" className="mt-2.5 flex gap-1.5">
            {product.colors.map((c) => (
              <li key={c.name}>
                <span
                  className="block size-3 rounded-full border border-ink/20"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="sr-only">{c.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <WishlistButton
        product={product}
        className="absolute right-1 top-1 z-10 sm:right-2 sm:top-2"
      />
      <div className={cn("pointer-events-none absolute inset-x-0 top-0", aspect)}>
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          aria-label={`Quick view: ${product.name}`}
          className="pointer-events-auto absolute bottom-2 right-2 z-10 grid size-10 place-items-center bg-ivory/90 text-sm font-medium transition-[opacity,transform,background-color,color] duration-500 ease-atelier hover:bg-ink hover:text-ivory focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:hover)]:inset-x-3 [@media(hover:hover)]:bottom-3 [@media(hover:hover)]:h-11 [@media(hover:hover)]:w-auto [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:bg-ivory [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:hover:bg-ink [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
        >
          <Eye className="size-4.5 stroke-[1.25] [@media(hover:hover)]:hidden" />
          <span className="hidden [@media(hover:hover)]:inline">Quick view</span>
        </button>
      </div>
    </article>
  );
}
