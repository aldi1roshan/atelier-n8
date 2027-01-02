"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getCategory } from "@/data/catalog";
import { CATALOGUE, categoryOf, clientsFrom, compactIDR, counts, dailySeries, downloadCSV, revenueOf, tally, unitsSold, useOrders, within, type Range } from "@/lib/admin/data";
import { paymentName, shippingName } from "@/lib/orders";
import { formatIDR, pluralize } from "@/lib/utils";
import { BarList, RevenueChart } from "./charts";
import { AdminPage, Panel, RangePicker, Thumb, td, th, tr } from "./ui";

export function ReportsAdmin() {
  const all = useOrders();
  const [range, setRange] = useState<Range>(30);
  const placed = within(all, range);
  const orders = placed.filter(counts);
  const revenue = revenueOf(orders);
  const clients = clientsFrom(all);
  const emails = new Set(orders.map((o) => o.customer.email.toLowerCase()));
  const returning = clients.filter((c) => emails.has(c.email) && c.orders.length > 1).length;
  const cancelled = placed.filter((o) => o.status === "Cancelled").length;
  const discounts = orders.reduce((sum, o) => sum + o.discount, 0);
  const sold = unitsSold(orders);
  const top = [...sold].sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 8);
  const share = (n: number, of: number) => (of ? `${Math.round((n / of) * 100)}%` : "0%");

  const exportDays = () =>
    downloadCSV(`atelier-n8-revenue-${range}-days`, ["Date", "Orders", "Revenue (IDR)", "Period before (IDR)"],
      dailySeries(all, range).map((d) => [
        [d.date.getFullYear(), String(d.date.getMonth() + 1).padStart(2, "0"), String(d.date.getDate()).padStart(2, "0")].join("-"),
        d.orders, d.revenue, d.previous,
      ]));

  return (
    <AdminPage
      title="Reports"
      need="reports.view"
      actions={
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <RangePicker value={range} onChange={setRange} />
          <Button variant="outline" size="sm" onClick={exportDays}><Download /> Export CSV</Button>
        </div>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title={`${formatIDR(revenue)} in ${range} days`} aside={pluralize(orders.length, "paid order")} className="lg:col-span-2">
          <RevenueChart key={range} points={dailySeries(all, range)} />
          <dl className="mt-7 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
            {[
              ["Clients who ordered", String(emails.size)],
              ["Of them, returning", share(returning, emails.size)],
              ["Given in discounts", compactIDR(discounts)],
              ["Orders cancelled", `${cancelled} (${share(cancelled, placed.length)})`],
            ].map(([label, value]) => (
              <div key={label}><dt className="text-sm text-umber">{label}</dt><dd className="mt-0.5 text-xl">{value}</dd></div>
            ))}
          </dl>
        </Panel>

        <Panel title="Revenue by category">
          <BarList
            format={compactIDR}
            rows={tally(orders.flatMap((o) => o.items), (i) => getCategory(categoryOf(i.productId) ?? "")?.name ?? "Other", (i) => i.unitPrice * i.quantity)}
          />
        </Panel>
        <Panel title="Where orders go">
          <BarList format={compactIDR} rows={tally(orders, (o) => o.customer.province, (o) => o.total).slice(0, 6).map((r) => ({ ...r, note: pluralize(orders.filter((o) => o.customer.province === r.label).length, "order") }))} />
        </Panel>

        <Panel flush title="Pieces that earn the most" className="lg:col-span-2">
          <table className="w-full">
            <thead>
              <tr>
                <th scope="col" className={th}>Piece</th>
                <th scope="col" className={`${th} text-right`}>Sold</th>
                <th scope="col" className={`${th} text-right`}>Revenue</th>
                <th scope="col" className={`${th} hidden text-right sm:table-cell`}>Share</th>
              </tr>
            </thead>
            <tbody>
              {top.map(([id, { units, revenue: earned }]) => (
                <tr key={id} className={tr}>
                  <td className={td}><div className="flex items-center gap-4"><Thumb productId={id} className="hidden sm:block" /><span className="font-medium">{CATALOGUE.find((p) => p.id === id)?.name}</span></div></td>
                  <td className={`${td} text-right tabular-nums`}>{units}</td>
                  <td className={`${td} text-right tabular-nums sm:whitespace-nowrap`}>{formatIDR(earned)}</td>
                  <td className={`${td} hidden text-right tabular-nums text-umber sm:table-cell`}>{share(earned, revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="How clients pay">
          <BarList format={(n) => pluralize(n, "order")} rows={tally(orders, (o) => paymentName(o.paymentMethod).replace("Bank Transfer / ", ""), () => 1)} />
        </Panel>
        <Panel title="How it is delivered">
          <BarList format={(n) => pluralize(n, "order")} rows={tally(orders, (o) => shippingName(o.shippingMethod), () => 1)} />
        </Panel>
      </div>
      <p className="mt-6 text-sm text-umber">Revenue counts paid orders, after discounts and with delivery. Figures are illustrative.</p>
    </AdminPage>
  );
}
