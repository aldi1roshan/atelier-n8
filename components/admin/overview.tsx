"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  CATALOGUE,
  ago,
  asOf,
  change,
  compactIDR,
  counts,
  dailySeries,
  revenueOf,
  unitsSold,
  useMessages,
  useOrders,
  within,
  type AdminOrder,
  type Range,
} from "@/lib/admin/data";
import { settingsStore, useCan, useStaff } from "@/lib/admin/staff";
import { useAllProducts } from "@/lib/catalogue";
import { orderPieces } from "@/lib/orders";
import { formatIDR, pluralize } from "@/lib/utils";
import { BarList, RevenueChart } from "./charts";
import { AdminPage, Panel, RangePicker, Status, Thumb } from "./ui";

const greeting = (hour: number) =>
  hour < 11 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

export function Overview() {
  const staff = useStaff();
  const can = useCan();
  const orders = useOrders();
  const [range, setRange] = useState<Range>(30);
  const now = asOf();

  return (
    <AdminPage
      title={`${greeting(now.getHours())}, ${staff?.name.split(" ")[0] ?? ""}`}
      intro={new Intl.DateTimeFormat("en-GB", { dateStyle: "full" }).format(now)}
      actions={can("reports.view") && <RangePicker value={range} onChange={setRange} />}
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_21rem]">
        {can("reports.view") ? <Revenue orders={orders} range={range} /> : <LatestOrders orders={orders} count={10} />}
        <Attention orders={orders} />
        {can("reports.view") && <LatestOrders orders={orders} count={6} />}
        {can("reports.view") && <BestSellers orders={within(orders, range)} range={range} />}
      </div>
    </AdminPage>
  );
}

function Delta({ value, days }: { value: number | null; days: number }) {
  if (value === null) return null;
  const up = value >= 0;
  return (
    <span className="text-sm text-umber">
      <span className={up ? "font-medium text-[#3f6b46]" : "font-medium text-alert"}>
        {up ? "+" : "−"}
        {Math.abs(value * 100).toFixed(0)}%
      </span>{" "}
      on the {days} days before
    </span>
  );
}

function Revenue({ orders, range }: { orders: AdminOrder[]; range: Range }) {
  const current = within(orders, range);
  const previous = within(orders, range, true);
  const paid = current.filter(counts);
  const paidBefore = previous.filter(counts);
  const revenue = revenueOf(current);
  const average = paid.length ? revenue / paid.length : 0;
  const pieces = paid.reduce((sum, o) => sum + orderPieces(o), 0);

  return (
    <Panel>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pb-8">
        <div>
          <p className="text-umber">Revenue</p>
          <p className="mt-1 text-[clamp(2.125rem,3.8vw,3.25rem)] font-light leading-tight tracking-[-0.03em]">{formatIDR(revenue)}</p>
          <p className="mt-3">
            <Delta value={change(revenue, revenueOf(previous))} days={range} />
          </p>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <Figure label="Orders" value={String(paid.length)} note={`${paidBefore.length} before`} />
          <Figure label="Average order" value={compactIDR(average)} note={`${compactIDR(paidBefore.length ? revenueOf(previous) / paidBefore.length : 0)} before`} />
          <Figure label="Pieces sold" value={String(pieces)} note={`${paidBefore.reduce((s, o) => s + orderPieces(o), 0)} before`} />
        </dl>
      </div>
      <RevenueChart key={range} points={dailySeries(orders, range)} />
    </Panel>
  );
}

const Figure = ({ label, value, note }: { label: string; value: string; note: string }) => (
  <div>
    <dt className="text-sm text-umber">{label}</dt>
    <dd className="mt-0.5 text-xl">{value}</dd>
    <dd className="text-sm text-umber">{note}</dd>
  </div>
);

/** What needs a person today. Each role only sees its own part of the work. */
function Attention({ orders }: { orders: AdminOrder[] }) {
  const can = useCan();
  const { lowStock, packWithinHours } = settingsStore.use();
  const messages = useMessages().filter((m) => !m.answered);
  const products = useAllProducts(CATALOGUE).filter((p) => !p.hidden && p.stock <= lowStock);
  const toPack = orders.filter((o) => o.status === "Confirmed");
  const toShip = orders.filter((o) => o.status === "Packed");
  const unpaid = orders.filter((o) => o.status === "Awaiting payment");
  const lateAt = new Date(asOf().getTime() - packWithinHours * 3_600_000).toISOString();
  const late = toPack.filter((o) => o.placedAt < lateAt).length;
  const soldOut = products.filter((p) => p.stock === 0).length;

  const tasks: false[] | (false | { count: number; label: string; note: string; href: string })[] = [
    can("orders.view") && { count: toPack.length, label: "to pack", note: late ? `${late} past ${packWithinHours} hours` : "All within time", href: "/admin/orders?status=Confirmed" },
    can("orders.view") && { count: toShip.length, label: "ready to ship", note: "Packed, waiting for the courier", href: "/admin/orders?status=Packed" },
    can("orders.view") && { count: unpaid.length, label: "awaiting payment", note: unpaid[0] ? `Latest ${ago(unpaid[0].placedAt).toLowerCase()}` : "Nobody to chase", href: "/admin/orders?status=Awaiting%20payment" },
    can("messages.reply") && { count: messages.length, label: messages.length === 1 ? "message to answer" : "messages to answer", note: messages[0] ? `Latest from ${messages[0].name}` : "The inbox is clear", href: "/admin/messages" },
    can("stock.adjust") && { count: products.length, label: "running low", note: soldOut ? `${soldOut} sold out` : "Nothing sold out", href: "/admin/stock?show=low" },
  ];

  return (
    <section aria-label="Needs attention" className="flex flex-col bg-ink px-6 pb-3 pt-6 text-ivory sm:px-7">
      <h2 className="font-serif text-xl">Needs attention</h2>
      <ul className="mt-3 flex flex-1 flex-col">
        {tasks.filter((t) => !!t).map((task) => (
          <li key={task.label} className="flex max-h-32 flex-1 border-t border-ivory/15 first:border-0">
            <Link href={task.href} className="group flex flex-1 items-center gap-4 py-3.5">
              <span className={`w-11 shrink-0 text-3xl font-light leading-none ${task.count ? "" : "text-ivory/40"}`}>{task.count}</span>
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block">{task.label}</span>
                <span className="block text-sm text-beige">{task.note}</span>
              </span>
              <ArrowRight aria-hidden className="size-4 shrink-0 stroke-[1.5] transition-transform duration-500 ease-atelier group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LatestOrders({ orders, count }: { orders: AdminOrder[]; count: number }) {
  return (
    <Panel flush title="Latest orders" aside={<Link href="/admin/orders" className="link-line text-ink">All orders</Link>}>
      <ul>
        {orders.slice(0, count).map((order) => (
          <li key={order.number} className="border-t">
            <Link href={`/admin/orders/${order.number}`} className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-ivory/70 sm:px-7">
              <Thumb productId={order.items[0]?.productId} />
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block truncate font-medium">{order.customer.fullName}</span>
                <span className="block truncate text-sm text-umber">
                  {order.items[0]?.name}
                  {orderPieces(order) > 1 && ` and ${orderPieces(order) - 1} more`}
                </span>
              </span>
              <span className="hidden w-40 shrink-0 sm:block"><Status value={order.status} /></span>
              <span className="w-32 shrink-0 text-right leading-snug">
                <span className="block tabular-nums">{formatIDR(order.total)}</span>
                <span className="block text-sm text-umber">{ago(order.placedAt)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function BestSellers({ orders, range }: { orders: AdminOrder[]; range: Range }) {
  const sold = unitsSold(orders);
  const rows = CATALOGUE.flatMap((p) => {
    const entry = sold.get(p.id);
    return entry ? [{ product: p, ...entry }] : [];
  })
    .sort((a, b) => b.units - a.units || b.revenue - a.revenue)
    .slice(0, 5);
  let note: ReactNode = `Last ${range} days`;
  if (rows.length === 0) note = null;
  return (
    <Panel title="Most wanted" aside={note}>
      <BarList
        format={(n) => pluralize(n, "piece")}
        rows={rows.map(({ product, units, revenue }) => ({
          label: product.name,
          amount: units,
          note: compactIDR(revenue),
          lead: <Thumb productId={product.id} />,
        }))}
      />
    </Panel>
  );
}
