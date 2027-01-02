"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useLiveProduct } from "@/lib/catalogue";
import { addToCart, cartStore, unitsInCart } from "@/lib/stores";
import type { Product } from "@/lib/types";
import { openPanel, toast } from "@/lib/ui-store";
import { cn } from "@/lib/utils";
import { WishlistButton } from "./wishlist-button";

function StockLine({ stock }: { stock: number }) {
  const low = stock > 0 && stock <= 5;
  const text =
    stock === 0
      ? "Sold out for now"
      : low
        ? `Only ${stock} left in the atelier`
        : "In stock, leaves the atelier within two days";
  return (
    <p className="flex items-center gap-2.5 text-sm text-umber">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          stock === 0 ? "bg-taupe" : low ? "bg-alert" : "bg-ink",
        )}
      />
      {text}
    </p>
  );
}

/** Variant selection, quantity and add to bag. Shared by Quick View and the product page. */
export function PurchaseForm({ product: base, onAdded }: { product: Product; onAdded?: () => void }) {
  const product = useLiveProduct(base);
  const id = useId();
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(false);
  const { lines } = cartStore.use();

  const remaining = Math.max(0, product.stock - unitsInCart(lines, product.id));
  const soldOut = product.stock === 0;
  const maxed = !soldOut && remaining === 0;
  const sizeLabel = product.sizeLabel ?? "Size";

  const submit = () => {
    if (product.sizes && !size) {
      setError(true);
      document.getElementById(`${id}-size-0`)?.focus();
      return;
    }
    const added = addToCart({ productId: product.id, color, size, quantity });
    if (added === 0) {
      toast({ title: "That’s all we have", description: `${product.name} is already in your bag.` });
      return;
    }
    if (added < quantity) {
      toast({ title: `We added ${added}`, description: "That is all we have left." });
    }
    setQuantity(1);
    onAdded?.();
    openPanel("cart");
  };

  return (
    <div className="space-y-7">
      {product.colors.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm">
            <span className="font-medium">Colour</span>{" "}
            <span className="text-umber">
              {color}
              {product.colors.length > 1 && color === product.colors[0].name && ", as pictured"}
            </span>
          </legend>
          <div className="flex gap-1.5">
            {product.colors.map((c) => (
              <label key={c.name} className="relative grid size-11 cursor-pointer place-items-center">
                <input
                  type="radio"
                  name={`${id}-color`}
                  value={c.name}
                  checked={color === c.name}
                  onChange={() => setColor(c.name)}
                  className="peer sr-only"
                />
                <span className="absolute inset-1 rounded-full border border-transparent transition-colors duration-300 peer-checked:border-ink peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink" />
                <span
                  className="size-7 rounded-full border border-ink/15"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {product.sizes && (
        <fieldset aria-describedby={error ? `${id}-size-error` : undefined}>
          <legend className="mb-3 text-sm font-medium">{sizeLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s, i) => (
              <label key={s} className="cursor-pointer">
                <input
                  id={`${id}-size-${i}`}
                  type="radio"
                  name={`${id}-size`}
                  value={s}
                  checked={size === s}
                  disabled={soldOut}
                  onChange={() => {
                    setSize(s);
                    setError(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "grid h-12 min-w-13 place-items-center border px-3.5 text-sm transition-colors duration-300 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:cursor-not-allowed peer-disabled:border-line peer-disabled:text-taupe",
                    error ? "border-alert" : "border-ink/25",
                  )}
                >
                  {s}
                </span>
              </label>
            ))}
          </div>
          {error && (
            <p id={`${id}-size-error`} role="alert" className="fade-up mt-3 text-sm text-alert">
              Choose a size to continue.
            </p>
          )}
        </fieldset>
      )}

      <div className="space-y-3">
        <div className="flex gap-3">
          {!soldOut && (
            <QuantityStepper
              size="lg"
              label="Quantity"
              value={quantity}
              max={Math.max(1, remaining)}
              onChange={setQuantity}
            />
          )}
          <Button size="lg" className="flex-1 px-4" disabled={soldOut || maxed} onClick={submit}>
            {soldOut ? (
              "Sold out"
            ) : maxed ? (
              <>
                <Check /> All stock in your bag
              </>
            ) : (
              "Add to bag"
            )}
          </Button>
        </div>
        <WishlistButton product={product} labelled />
      </div>
      <StockLine stock={product.stock} />
    </div>
  );
}
