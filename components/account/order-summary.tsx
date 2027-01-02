import type { ReactNode } from "react";
import { OrderTotals } from "@/components/cart/order-totals";
import { OrderLines } from "@/components/checkout/order-lines";
import { paymentName, shippingName } from "@/lib/orders";
import type { Order } from "@/lib/types";
import { formatDate } from "@/lib/utils";

/** The full record of an order. Shown on the confirmation page and in the account. */
export function OrderSummary({ order }: { order: Order }) {
  const c = order.customer;
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <dl className="grid content-start gap-x-8 gap-y-7 sm:grid-cols-2">
        <Fact label="Order number" wide>
          <span className="font-serif text-2xl">{order.number}</span>
        </Fact>
        <Fact label="Placed">{formatDate(order.placedAt)}</Fact>
        <Fact label="Status">{order.status}</Fact>
        <Fact label="Delivery">{shippingName(order.shippingMethod)}</Fact>
        {order.tracking && <Fact label="Tracking number">{order.tracking}</Fact>}
        <Fact label="Payment">{paymentName(order.paymentMethod)}</Fact>
        <Fact label="Contact">
          {c.fullName}
          <br />
          <span className="break-words">{c.email}</span>
          <br />
          {c.phone}
        </Fact>
        <Fact label="Address">
          {c.street}
          <br />
          {c.district}, {c.city}
          <br />
          {c.province} {c.postalCode}
        </Fact>
        {c.notes && (
          <Fact label="Delivery notes" wide>
            {c.notes}
          </Fact>
        )}
      </dl>
      <div className="bg-paper p-6 sm:p-9">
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
      </div>
    </div>
  );
}

function Fact({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-sm text-umber">{label}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
  );
}
