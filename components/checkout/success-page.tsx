"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { EASE } from "@/components/motion/tokens";
import { OrderSummary } from "@/components/account/order-summary";
import { Button } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { useHydrated } from "@/lib/persistent-store";
import { ordersStore } from "@/lib/stores";

export function SuccessPage() {
  const hydrated = useHydrated();
  const number = useSearchParams().get("order");
  const order = ordersStore.use().find((o) => o.number === number);

  // The router keeps the payment page's scroll offset here, which would hide the confirmation.
  useEffect(() => window.scrollTo(0, 0), []);

  if (!hydrated) {
    return (
      <div className="gutter pb-32 pt-32 lg:pt-44">
        <Skeleton className="h-120" />
      </div>
    );
  }
  if (!order) {
    return (
      <EmptyState
        className="pb-32 pt-40"
        title="We can’t find that order"
        action={
          <Button asChild>
            <Link href="/account/orders">View demo orders</Link>
          </Button>
        }
      >
        Demo orders live in the browser that placed them. This one isn’t stored here.
      </EmptyState>
    );
  }

  const firstName = order.customer.fullName.trim().split(/\s+/)[0];
  return (
    <>
      <section className="gutter bg-ink pb-20 pt-36 text-ivory lg:pb-28 lg:pt-48">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="display overflow-hidden pb-[0.12em] text-[clamp(3.25rem,8vw,8rem)]">
              <span className="rise-in block">Thank you,</span>
              <span className="rise-in block italic [animation-delay:120ms]">{firstName}.</span>
            </h1>
            <p className="fade-up mt-6 max-w-md text-beige [animation-delay:500ms]">
              Your demo order is confirmed. No payment was taken and no parcel will be sent, but it
              is saved to your demo account so you can look back at it.
            </p>
          </div>
          <svg viewBox="0 0 100 180" aria-hidden className="h-44 w-auto shrink-0 text-beige lg:h-64">
            <m.path
              d="M50 84C24 72 18 56 18 44a32 32 0 0 1 64 0c0 12-6 28-32 40-28 13-38 28-38 46a38 38 0 0 0 76 0c0-18-10-33-38-46Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, delay: 0.3, ease: EASE }}
            />
          </svg>
        </div>
      </section>
      <div className="gutter mx-auto max-w-7xl py-16 lg:py-24">
        <OrderSummary order={order} />
        <div className="mt-14 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/shop">Continue shopping</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/account/orders">View demo orders</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
