"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NEXT_STEP, ago, dateTime, downloadCSV, setOrderStatus, useOrders } from "@/lib/admin/data";
import { useCan } from "@/lib/admin/staff";
import { orderPieces, paymentName, shippingName } from "@/lib/orders";
import type { OrderStatus } from "@/lib/types";
import { toast } from "@/lib/ui-store";
import { cn, formatIDR, pluralize } from "@/lib/utils";
import { AdminPage, Blank, More, Panel, SearchField, Segments, Status, Thumb, td, th, tr } from "./ui";

const STATUSES: OrderStatus[] = ["Awaiting payment", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];
const PAGE = 20;

export function OrdersAdmin() {
  const params = useSearchParams();
  const router = useRouter();
  const can = useCan();
  const orders = useOrders();
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [picked, setPicked] = useState<string[]>([]);

  const raw = params.get("status") as OrderStatus | null;
  const status = raw && STATUSES.includes(raw) ? raw : "All";
  const q = query.trim().toLowerCase();
  const found = orders.filter(
    (o) =>
      !q ||
      [o.number, o.customer.fullName, o.customer.email, o.customer.city, ...o.items.map((i) => i.name)]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  const list = status === "All" ? found : found.filter((o) => o.status === status);
  const shown = list.slice(0, limit);
  const step = status === "All" ? undefined : NEXT_STEP[status];
  const bulk = can("orders.manage") && !!step;
  const selected = shown.filter((o) => picked.includes(o.number));

  const choose = (next: OrderStatus | "All") => {
    setPicked([]);
    setLimit(PAGE);
    router.replace(next === "All" ? "/admin/orders" : `/admin/orders?status=${encodeURIComponent(next)}`, { scroll: false });
  };
  const advance = () => {
    if (!step) return;
    selected.forEach((o) => setOrderStatus(o, step.to));
    toast({ title: `${pluralize(selected.length, "order")} now ${step.to.toLowerCase()}` });
    setPicked([]);
  };
  const exportList = () =>
    downloadCSV(
      `atelier-n8-orders-${new Date().toISOString().slice(0, 10)}`,
      ["Order", "Placed", "Status", "Client", "Email", "City", "Pieces", "Payment", "Delivery", "Promo", "Total (IDR)"],
      list.map((o) => [o.number, o.placedAt, o.status, o.customer.fullName, o.customer.email, o.customer.city, orderPieces(o), paymentName(o.paymentMethod), shippingName(o.shippingMethod), o.promoCode ?? "", o.total]),
    );

  return (
    <AdminPage
      title="Orders"
      need="orders.view"
      actions={
        <Button variant="outline" size="sm" onClick={exportList} disabled={list.length === 0}>
          <Download /> Export CSV
        </Button>
      }
    >
      <div className="mb-4 flex flex-col-reverse gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Segments
          label="Status"
          value={status}
          onChange={choose}
          options={[
            { value: "All" as const, label: "All", count: found.length },
            ...STATUSES.map((s) => ({ value: s, label: s, count: found.filter((o) => o.status === s).length })),
          ]}
        />
        <SearchField
          label="Search orders"
          className="w-full xl:w-72"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
        />
      </div>

      {bulk && shown.length > 0 && (
        <div className="mb-4 flex min-h-14 flex-wrap items-center justify-between gap-3 bg-sand px-5 py-2 sm:px-7">
          <label className="flex min-h-10 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              className="size-4 accent-ink"
              checked={selected.length === shown.length}
              onChange={(e) => setPicked(e.target.checked ? shown.map((o) => o.number) : [])}
            />
            {selected.length ? `${selected.length} selected` : "Select all shown"}
          </label>
          <Button size="sm" disabled={selected.length === 0} onClick={advance}>
            {step.label}
          </Button>
        </div>
      )}

      <Panel flush>
        {list.length === 0 ? (
          <Blank>{q ? `No orders match “${query.trim()}”.` : "No orders here right now."}</Blank>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr>
                  <th scope="col" className={th}>Order</th>
                  <th scope="col" className={cn(th, "hidden md:table-cell")}>Client</th>
                  <th scope="col" className={cn(th, "hidden sm:table-cell")}>Status</th>
                  <th scope="col" className={cn(th, "hidden 2xl:table-cell")}>Payment</th>
                  <th scope="col" className={cn(th, "hidden xl:table-cell")}>Delivery</th>
                  <th scope="col" className={cn(th, "text-right")}>Total</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((order) => (
                  <tr key={order.number} className={cn(tr, "relative")}>
                    <td className={td}>
                      <div className="flex items-center gap-4">
                        {bulk && (
                          <input
                            type="checkbox"
                            aria-label={`Select ${order.number}`}
                            checked={picked.includes(order.number)}
                            onChange={(e) =>
                              setPicked((all) => (e.target.checked ? [...all, order.number] : all.filter((n) => n !== order.number)))
                            }
                            className="relative z-10 size-4 shrink-0 cursor-pointer accent-ink"
                          />
                        )}
                        <Thumb productId={order.items[0]?.productId} className="hidden xs:block" />
                        <div className="min-w-0 leading-snug">
                          <Link href={`/admin/orders/${order.number}`} className="whitespace-nowrap font-medium after:absolute after:inset-0 after:content-['']">
                            {order.number}
                          </Link>
                          <span className="block text-sm text-umber" title={dateTime(order.placedAt)}>
                            {ago(order.placedAt)}, {pluralize(orderPieces(order), "piece")}
                          </span>
                          <span className="block text-sm md:hidden">{order.customer.fullName}</span>
                          <span className="mt-1 block sm:hidden"><Status value={order.status} /></span>
                        </div>
                      </div>
                    </td>
                    <td className={cn(td, "hidden leading-snug md:table-cell")}>
                      {order.customer.fullName}
                      <span className="block text-sm text-umber">{order.customer.city}</span>
                    </td>
                    <td className={cn(td, "hidden sm:table-cell")}><Status value={order.status} /></td>
                    <td className={cn(td, "hidden text-umber 2xl:table-cell")}>{paymentName(order.paymentMethod).replace("Bank Transfer / ", "")}</td>
                    <td className={cn(td, "hidden text-umber xl:table-cell")}>{shippingName(order.shippingMethod).replace(" Delivery", "")}</td>
                    <td className={cn(td, "whitespace-nowrap text-right tabular-nums")}>{formatIDR(order.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <More shown={shown.length} total={list.length} onMore={() => setLimit(limit + PAGE)} />
          </>
        )}
      </Panel>
    </AdminPage>
  );
}
