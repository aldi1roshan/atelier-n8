"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { RecentlyViewed } from "@/components/product/product-rows";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState, LinesSkeleton, Skeleton } from "@/components/ui/states";
import { useHydrated } from "@/lib/persistent-store";
import { computeTotals } from "@/lib/pricing";
import { cartStore, clearCart } from "@/lib/stores";
import { toast } from "@/lib/ui-store";
import { CartLineItem } from "./cart-line";
import { OrderTotals } from "./order-totals";
import { PromoForm } from "./promo-form";

export function CartPage() {
  const hydrated = useHydrated();
  const { lines, promoCode } = cartStore.use();

  if (!hydrated) {
    return (
      <div className="gutter grid gap-16 pb-32 lg:grid-cols-[1.6fr_1fr]">
        <LinesSkeleton />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <>
        <EmptyState
          className="pb-32 pt-6"
          title="Nothing here yet"
          action={
            <>
              <Button asChild>
                <Link href="/shop">Continue shopping</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/wishlist">Open your wishlist</Link>
              </Button>
            </>
          }
        >
          Your bag is empty. The best sellers are a good place to start.
        </EmptyState>
        <RecentlyViewed />
      </>
    );
  }

  const totals = computeTotals(lines, promoCode);
  const empty = () => {
    clearCart();
    toast({ title: "Your bag has been emptied" });
  };

  return (
    <div className="gutter grid items-start gap-14 pb-32 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
      <div>
        <ul className="border-t">
          <AnimatePresence initial={false}>
            {lines.map((line) => (
              <m.li
                key={line.key}
                className="overflow-hidden border-b"
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="py-7">
                  <CartLineItem line={line} large />
                </div>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-6 flex justify-between gap-4">
          <Link href="/shop" className="link-line">
            Continue shopping
          </Link>
          <ConfirmDialog
            trigger={
              <button type="button" className="link-hover text-umber">
                Empty bag
              </button>
            }
            title="Empty your bag?"
            description="Every piece in it will be removed. Your wishlist stays as it is."
            confirmLabel="Empty bag"
            cancelLabel="Keep everything"
            onConfirm={empty}
          />
        </div>
      </div>

      <aside aria-label="Order summary" className="bg-paper p-6 sm:p-9 lg:sticky lg:top-28">
        <h2 className="mb-7 font-serif text-2xl">Summary</h2>
        <div className="mb-8">
          <PromoForm subtotal={totals.subtotal} promoCode={promoCode} />
        </div>
        <OrderTotals
          totals={totals}
          promoCode={totals.promo?.code}
          shippingLabel="Regular delivery, Jakarta"
          totalLabel="Estimated total"
        />
        <Button asChild full size="lg" className="mt-8">
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
        <p className="mt-4 text-sm text-umber">
          The final delivery fee depends on your address. No real payment is ever taken.
        </p>
      </aside>
    </div>
  );
}
