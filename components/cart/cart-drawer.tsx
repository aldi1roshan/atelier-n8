"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/overlays";
import { EmptyState } from "@/components/ui/states";
import { subtotalOf } from "@/lib/pricing";
import { cartStore } from "@/lib/stores";
import { closePanel, useUI } from "@/lib/ui-store";
import { formatIDR } from "@/lib/utils";
import { CartLineItem } from "./cart-line";

export function CartDrawer() {
  const { panel } = useUI();
  const { lines } = cartStore.use();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <Drawer
      title={count ? `Your bag (${count})` : "Your bag"}
      open={panel === "cart"}
      onOpenChange={(open) => !open && closePanel()}
    >
      {lines.length === 0 ? (
        <EmptyState
          className="flex-1 justify-center py-10"
          title="Your bag is empty"
          action={
            <Button asChild>
              <Link href="/new-arrivals" onClick={closePanel}>
                See what’s new
              </Link>
            </Button>
          }
        >
          Pieces you add will wait here, even if you close the page.
        </EmptyState>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto overscroll-contain px-6">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <m.li
                  key={line.key}
                  className="overflow-hidden border-b"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <div className="py-5">
                    <CartLineItem line={line} />
                  </div>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="border-t bg-paper px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
            <div className="flex items-baseline justify-between">
              <span>Subtotal</span>
              <span className="text-lg font-medium tabular-nums">
                {formatIDR(subtotalOf(lines))}
              </span>
            </div>
            <p className="mt-1 text-sm text-umber">Delivery and promo codes come next.</p>
            <div className="mt-5 grid gap-3">
              <Button asChild full size="lg">
                <Link href="/checkout" onClick={closePanel}>
                  Proceed to checkout
                </Link>
              </Button>
              <Button asChild full variant="outline">
                <Link href="/cart" onClick={closePanel}>
                  View bag
                </Link>
              </Button>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
}
