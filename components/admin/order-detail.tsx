"use client";

import { ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { OrderTotals } from "@/components/cart/order-totals";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { TextAreaField, TextField } from "@/components/ui/field";
import { Wordmark } from "@/components/ui/wordmark";
import { NEXT_STEP, canCancel, dateTime, setOrderNote, setOrderStatus, useOrders, type AdminOrder } from "@/lib/admin/data";
import { useCan } from "@/lib/admin/staff";
import { orderPieces, paymentName, shippingName } from "@/lib/orders";
import { toast } from "@/lib/ui-store";
import { formatDate, formatIDR, pluralize } from "@/lib/utils";
import { AdminPage, Blank, Panel, Status, Thumb } from "./ui";

export function OrderAdmin({ number }: { number: string }) {
  const order = useOrders().find((o) => o.number === number);
  const can = useCan();
  return (
    <>
      <AdminPage
        title={order ? order.number : "Order not found"}
        need="orders.view"
        intro={order && `Placed ${dateTime(order.placedAt)} by ${order.customer.fullName}`}
        actions={
          order && (
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer /> Print packing slip
            </Button>
          )
        }
      >
        <Link href="/admin/orders" className="-mt-3 mb-6 inline-flex items-center gap-2 py-1 text-umber transition-colors hover:text-ink">
          <ArrowLeft aria-hidden className="size-4 stroke-[1.5]" /> All orders
        </Link>
        {order ? <Detail order={order} /> : <Panel flush><Blank>There is no order with the number {number}.</Blank></Panel>}
      </AdminPage>
      {order && can("orders.view") && <PackingSlip order={order} />}
    </>
  );
}

function Detail({ order }: { order: AdminOrder }) {
  const can = useCan();
  const c = order.customer;
  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_23rem]">
      <div className="grid gap-4">
        <Panel flush title={pluralize(orderPieces(order), "piece")} aside={<Status value={order.status} />}>
          <ul>
            {order.items.map((item) => (
              <li key={item.key} className="flex items-center gap-5 border-t px-5 py-4 sm:px-7">
                <Thumb productId={item.productId} className="h-20 w-16" />
                <div className="min-w-0 flex-1 leading-snug">
                  <p className="font-medium">{item.name}</p>
                  <p className="mt-0.5 text-sm text-umber">{[item.color, item.size].filter(Boolean).join(", ")}</p>
                  <p className="text-sm text-umber">{item.productId}</p>
                </div>
                <div className="text-right leading-snug tabular-nums">
                  {formatIDR(item.unitPrice * item.quantity)}
                  <span className="block text-sm text-umber">Quantity {item.quantity}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t px-5 py-6 sm:ml-auto sm:max-w-md sm:px-7">
            <OrderTotals totals={order} promoCode={order.promoCode} shippingLabel={shippingName(order.shippingMethod)} totalLabel="Total" />
          </div>
        </Panel>

        <Panel title="Client and delivery">
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            <Fact label="Client">
              {can("customers.view") ? (
                <Link href={`/admin/clients?open=${encodeURIComponent(c.email.toLowerCase())}`} className="link-line">{c.fullName}</Link>
              ) : (
                c.fullName
              )}
              <span className="block break-words">{c.email}</span>
              <span className="block">{c.phone}</span>
            </Fact>
            <Fact label="Address">
              {c.street}
              <span className="block">{c.district}, {c.city}</span>
              <span className="block">{c.province} {c.postalCode}</span>
            </Fact>
            <Fact label="Payment">{paymentName(order.paymentMethod)}</Fact>
            <Fact label="Delivery">
              {shippingName(order.shippingMethod)}
              {order.tracking && <span className="block">Tracking {order.tracking}</span>}
            </Fact>
            {c.notes && <div className="sm:col-span-2"><Fact label="Note from the client">{c.notes}</Fact></div>}
          </dl>
        </Panel>
      </div>

      <div className="grid gap-4">
        {can("orders.manage") && <NextStep key={order.status} order={order} />}
        <Panel title="Progress">
          <ol className="relative space-y-5 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-line">
            {order.history.toReversed().map((event, i) => (
              <li key={event.status + event.at} className="relative flex gap-4 leading-snug">
                <span aria-hidden className={`relative mt-1 size-[15px] shrink-0 rounded-full border-[3px] border-paper ${i === 0 ? "bg-ink" : "bg-taupe"}`} />
                <span>
                  {event.status}
                  <span className="block text-sm text-umber">{dateTime(event.at)}, {event.by}</span>
                </span>
              </li>
            ))}
          </ol>
        </Panel>
        {can("orders.manage") && <Note key={order.number} order={order} />}
      </div>
    </div>
  );
}

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <dt className="text-sm text-umber">{label}</dt>
    <dd className="mt-1">{children}</dd>
  </div>
);

function NextStep({ order }: { order: AdminOrder }) {
  const [tracking, setTracking] = useState("");
  const step = NEXT_STEP[order.status];
  const cancellable = canCancel(order.status);
  if (!step) return null;
  return (
    <Panel title="Next step">
      {order.status === "Packed" && (
        <TextField label="Tracking number" optional value={tracking} onChange={(e) => setTracking(e.target.value)} className="mb-4" />
      )}
      <Button
        full
        onClick={() => {
          setOrderStatus(order, step.to, tracking.trim() || undefined);
          toast({ title: `Order ${step.to.toLowerCase()}`, description: order.number });
        }}
      >
        {step.label}
      </Button>
      {cancellable && (
        <ConfirmDialog
          trigger={<Button full variant="ghost" className="mt-2 text-alert">Cancel order</Button>}
          title="Cancel this order?"
          description={`${order.number} will be closed and its pieces go back into stock.`}
          confirmLabel="Cancel order"
          cancelLabel="Keep it"
          onConfirm={() => {
            setOrderStatus(order, "Cancelled");
            toast({ title: "Order cancelled", description: "The pieces are back in stock." });
          }}
        />
      )}
    </Panel>
  );
}

function Note({ order }: { order: AdminOrder }) {
  const [note, setNote] = useState(order.note);
  return (
    <Panel title="Team note">
      <TextAreaField label="Only staff can see this" value={note} onChange={(e) => setNote(e.target.value)} />
      <Button
        variant="outline"
        size="sm"
        className="mt-3"
        disabled={note === order.note}
        onClick={() => {
          setOrderNote(order.number, note);
          toast({ title: "Note saved" });
        }}
      >
        Save note
      </Button>
    </Panel>
  );
}

/** Printed in place of the page. Prices are left off, as the house promises its clients. */
function PackingSlip({ order }: { order: AdminOrder }) {
  const c = order.customer;
  return (
    <div className="hidden p-10 text-black print:block">
      <div className="flex items-baseline justify-between border-b border-black pb-6">
        <Wordmark className="text-3xl" />
        <p>{order.number}</p>
      </div>
      <div className="grid grid-cols-2 gap-10 py-8">
        <p>
          {c.fullName}<br />{c.street}<br />{c.district}, {c.city}<br />{c.province} {c.postalCode}<br />{c.phone}
        </p>
        <p>
          {formatDate(order.placedAt)}<br />{shippingName(order.shippingMethod)}
          {order.tracking && <><br />Tracking {order.tracking}</>}
        </p>
      </div>
      <table className="w-full">
        <thead>
          <tr className="border-b border-black text-left">
            <th className="py-2 font-medium">Piece</th><th className="font-medium">Reference</th><th className="font-medium">Variant</th><th className="text-right font-medium">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((i) => (
            <tr key={i.key} className="border-b">
              <td className="py-3">{i.name}</td><td>{i.productId}</td><td>{[i.color, i.size].filter(Boolean).join(", ")}</td><td className="text-right">{i.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-12 font-serif text-2xl italic">Made slowly, worn often, kept for good.</p>
    </div>
  );
}
