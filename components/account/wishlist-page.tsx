"use client";

import Link from "next/link";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState, ProductGridSkeleton } from "@/components/ui/states";
import { getProductById } from "@/data/products";
import { catalogueStore } from "@/lib/catalogue";
import { useHydrated } from "@/lib/persistent-store";
import { wishlistStore } from "@/lib/stores";
import { pluralize } from "@/lib/utils";

/** Open to everyone, signed in or not: the list belongs to the browser. */
export function WishlistPage() {
  const hydrated = useHydrated();
  const overrides = catalogueStore.use();
  const products = wishlistStore
    .use()
    .map(getProductById)
    .filter((p) => p !== undefined)
    .filter((p) => !overrides[p.id]?.hidden);

  if (!hydrated) return <ProductGridSkeleton count={4} />;
  if (products.length === 0) {
    return (
      <EmptyState
        className="py-10"
        title="Nothing saved yet"
        action={
          <Button asChild>
            <Link href="/best-sellers">Browse best sellers</Link>
          </Button>
        }
      >
        Tap the heart on any piece and it will be kept here, on this device.
      </EmptyState>
    );
  }
  return (
    <>
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-umber">{pluralize(products.length, "piece")}</p>
        <ConfirmDialog
          trigger={
            <button type="button" className="link-hover min-h-10 text-umber">
              Clear wishlist
            </button>
          }
          title="Clear your wishlist?"
          description="Every saved piece will be removed from this browser."
          confirmLabel="Clear wishlist"
          onConfirm={() => wishlistStore.reset()}
        />
      </div>
      <ProductGrid products={products} />
    </>
  );
}
