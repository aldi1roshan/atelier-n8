"use client";

import { Heart } from "lucide-react";
import * as m from "motion/react-m";
import { toggleWishlist, wishlistStore } from "@/lib/stores";
import type { Product } from "@/lib/types";
import { toast } from "@/lib/ui-store";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  product: Product;
  className?: string;
  /** Shows a text label and a border, for the product page. */
  labelled?: boolean;
}

export function WishlistButton({ product, className, labelled }: WishlistButtonProps) {
  const saved = wishlistStore.use().includes(product.id);

  const toggle = () => {
    const nowSaved = toggleWishlist(product.id);
    toast(
      nowSaved
        ? {
            title: "Saved to your wishlist",
            description: product.name,
            action: { label: "View wishlist", href: "/wishlist" },
          }
        : {
            title: "Removed from your wishlist",
            description: product.name,
            action: { label: "Undo", onClick: () => toggleWishlist(product.id) },
          },
    );
  };

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={labelled ? undefined : `Save ${product.name} to wishlist`}
      onClick={toggle}
      className={cn(
        labelled
          ? "inline-flex h-14 w-full items-center justify-center gap-3 border border-ink/30 font-medium transition-colors duration-500 ease-atelier hover:border-ink"
          : "relative grid size-10 place-items-center text-ink before:absolute before:inset-0.5 before:rounded-full before:bg-ivory/85 before:content-[''] *:relative",
        className,
      )}
    >
      <m.span
        key={String(saved)}
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Heart
          className={cn(
            "size-5 stroke-[1.25] transition-[fill] duration-300",
            saved && "fill-current",
          )}
        />
      </m.span>
      {labelled && (saved ? "Saved to wishlist" : "Add to wishlist")}
    </button>
  );
}
