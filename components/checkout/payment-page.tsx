"use client";

import { Banknote, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { OrderTotals } from "@/components/cart/order-totals";
import { Button } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { PAYMENT_METHODS } from "@/data/commerce";
import { shippingName } from "@/lib/orders";
import { useHydrated } from "@/lib/persistent-store";
import { confirmPendingOrder, pendingOrderStore } from "@/lib/stores";
import type { Order, PaymentMethodId } from "@/lib/types";
import { formatIDR } from "@/lib/utils";
import { PaymentEmblem } from "./payment-emblem";
import { OrderLines } from "./order-lines";

export function PaymentPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const order = pendingOrderStore.use();
  const [processing, setProcessing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const confirm = () => {
    setProcessing(true);
    // A short pause so the confirmation reads as a step. No request is made.
    timer.current = setTimeout(() => {
      const confirmed = confirmPendingOrder();
      if (confirmed) router.replace(`/checkout/success?order=${confirmed.number}`);
    }, 1400);
  };

  if (!hydrated || (!order && processing)) {
    return (
      <div className="gutter mx-auto max-w-6xl pb-32">
        <Skeleton className="h-120" />
      </div>
    );
  }
  if (!order) {
    return (
      <EmptyState
        className="pb-32"
        title="No payment waiting"
        action={
          <Button asChild>
            <Link href="/cart">Open your bag</Link>
          </Button>
        }
      >
        This order was already completed, or it was never started.
      </EmptyState>
    );
  }

  const method = PAYMENT_METHODS.find((m) => m.id === order.paymentMethod) ?? PAYMENT_METHODS[0];

  return (
    <div className="gutter mx-auto grid max-w-7xl items-start gap-12 pb-32 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <section aria-labelledby="method-title" className="bg-paper">
        
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id="method-title" className="font-serif text-2xl sm:text-3xl">
              {method.name}
            </h2>
            <p className="text-lg font-medium tabular-nums">{formatIDR(order.total)}</p>
          </div>
          <p className="mt-1 text-umber">Order {order.number}</p>

          <div className="my-9">
            <PaymentVisual method={method.id} order={order} />
          </div>

          <ol className="space-y-4">
            {method.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span aria-hidden className="w-5 shrink-0 font-serif text-xl italic leading-7 text-taupe">
                  {i + 1}
                </span>
                <span className="leading-7">{step}</span>
              </li>
            ))}
          </ol>

          <Button full size="lg" className="mt-10" onClick={confirm} disabled={processing}>
            {processing ? "Confirming…" : method.id === "cod" ? "Place order" : "Confirm payment"}
          </Button>
          <p role="status" className="mt-4 text-center text-sm text-umber">
            {processing
              ? "One moment. We’re completing your order."
              : "You can view your order in your account afterwards."}
          </p>
          <div className="mt-6 text-center">
            <Link href="/checkout" className="link-line">
              Change payment method
            </Link>
          </div>
        </div>
      </section>

      <aside aria-label="Order summary" className="lg:sticky lg:top-28">
        <h2 className="mb-6 font-serif text-2xl">Order summary</h2>
        <OrderLines items={order.items} />
        <div className="mt-7 border-t pt-6">
          <OrderTotals
            totals={order}
            promoCode={order.promoCode}
            shippingLabel={shippingName(order.shippingMethod)}
            totalLabel="Grand total"
          />
        </div>
      </aside>
    </div>
  );
}

function PaymentVisual({ method, order }: { method: PaymentMethodId; order: Order }) {
  if (method === "qris") return <PaymentEmblem />;
  if (method === "virtual-account") {
    return (
      <div className="border border-ink/20 bg-ivory px-6 py-9 text-center">
        <p className="text-sm text-umber">Payment reference</p>
        <p className="mt-3 select-none font-serif text-[clamp(1.5rem,5vw,2.25rem)] leading-tight">
          {order.number}
        </p>
        <p className="mt-3 text-sm text-umber">Bank Transfer / Virtual Account</p>
      </div>
    );
  }
  const wallet = method === "e-wallet";
  const Icon = wallet ? Wallet : Banknote;
  return (
    <div className="flex flex-col items-center border border-ink/20 bg-ivory px-6 py-10 text-center">
      <Icon aria-hidden className="size-9 stroke-1" />
      <p className="mt-4 font-serif text-2xl">
        {wallet ? "Approve in your wallet" : "Pay on delivery"}
      </p>
      <p className="mt-2 max-w-xs text-sm text-umber">
        {wallet
          ? "Check the total, then confirm below."
          : "Nothing is due today."}
      </p>
    </div>
  );
}
