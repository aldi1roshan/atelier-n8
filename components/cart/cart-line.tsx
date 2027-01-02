"use client";

import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { catalogueStore, liveProductById } from "@/lib/catalogue";
import { cartStore, removeLine, restoreLine, setLineQuantity, unitsInCart } from "@/lib/stores";
import type { CartLine } from "@/lib/types";
import { toast } from "@/lib/ui-store";
import { cn, formatIDR } from "@/lib/utils";

export const variantLabel = (line: Pick<CartLine, "color" | "size">) =>
  [line.color, line.size].filter(Boolean).join(", ");

export function CartLineItem({ line, large }: { line: CartLine; large?: boolean }) {
  catalogueStore.use();
  const product = liveProductById(line.productId);
  const { lines } = cartStore.use();
  if (!product) return null;

  const max = product.stock - (unitsInCart(lines, product.id) - line.quantity);
  const remove = () => {
    removeLine(line.key);
    toast({
      title: "Removed from your bag",
      description: product.name,
      action: { label: "Undo", onClick: () => restoreLine(line) },
    });
  };

  return (
    <div className={cn("flex", large ? "gap-5 sm:gap-8" : "gap-4")}>
      <Link
        href={`/products/${product.slug}`}
        className={cn(
          "relative aspect-[4/5] shrink-0 overflow-hidden bg-sand",
          large ? "w-28 sm:w-40" : "w-24",
        )}
      >
        <Photo image={product.images[0]} sizes={large ? "160px" : "96px"} decorative />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={cn("flex gap-x-6", large ? "flex-col sm:flex-row sm:justify-between" : "flex-col")}>
          <div className="min-w-0">
            <Link
              href={`/products/${product.slug}`}
              className={cn("font-medium leading-snug", large && "sm:font-serif sm:text-xl sm:font-normal")}
            >
              {product.name}
            </Link>
            {variantLabel(line) && <p className="mt-1 text-sm text-umber">{variantLabel(line)}</p>}
          </div>
          <p className={cn("tabular-nums", large ? "mt-1 sm:mt-0" : "mt-1 text-sm")}>
            {formatIDR(product.price * line.quantity)}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityStepper
            label={`Quantity of ${product.name}`}
            value={line.quantity}
            max={max}
            onChange={(q) => setLineQuantity(line.key, q)}
          />
          <button
            type="button"
            onClick={remove}
            aria-label={`Remove ${product.name}`}
            className="link-hover min-h-10 text-sm text-umber"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
