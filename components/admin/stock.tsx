"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { SelectField, TextField } from "@/components/ui/field";
import { Drawer } from "@/components/ui/overlays";
import { searchProducts } from "@/data/products";
import { CATALOGUE, compactIDR, dateTime, unitsSold, useOrders, within } from "@/lib/admin/data";
import { currentStaff, record, settingsStore } from "@/lib/admin/staff";
import { moveStock, movementStore, useAllProducts, type LiveProduct, type StockMovement } from "@/lib/catalogue";
import { toast } from "@/lib/ui-store";
import { cn, pluralize } from "@/lib/utils";
import { StockLevel } from "./products";
import { AdminPage, Blank, Panel, SearchField, Segments, Thumb, td, th, tr } from "./ui";

const REASONS = ["New delivery", "Client return", "Stock count", "Damaged", "Press or photo loan"];
type Show = "all" | "low" | "movements";

export function StockAdmin() {
  const params = useSearchParams();
  const router = useRouter();
  const { lowStock } = settingsStore.use();
  const products = useAllProducts(CATALOGUE);
  const movements = movementStore.use();
  const sold = unitsSold(within(useOrders(), 30));
  const [query, setQuery] = useState("");

  const show = (["low", "movements"].includes(params.get("show") ?? "") ? params.get("show") : "all") as Show;
  const go = (next: { show?: Show; open?: string | null }) => {
    const search = new URLSearchParams();
    const view = next.show ?? show;
    if (view !== "all") search.set("show", view);
    if (next.open) search.set("open", next.open);
    router.replace(search.size ? `/admin/stock?${search}` : "/admin/stock", { scroll: false });
  };

  const low = products.filter((p) => !p.hidden && p.stock <= lowStock);
  const ids = new Set((query.trim() ? searchProducts(query, products) : products).map((p) => p.id));
  const list = (show === "low" ? low : products).filter((p) => ids.has(p.id)).sort((a, b) => a.stock - b.stock);
  const editing = products.find((p) => p.id === params.get("open"));
  const pieces = products.reduce((sum, p) => sum + p.stock, 0);
  const value = products.reduce((sum, p) => sum + p.stock * p.price, 0);

  /** How long the shelf lasts at the pace of the last 30 days. */
  const cover = (p: LiveProduct) => {
    const pace = (sold.get(p.id)?.units ?? 0) / 30;
    if (p.stock === 0) return "Out of stock";
    if (pace === 0) return "No recent sales";
    const days = Math.round(p.stock / pace);
    return days > 90 ? "Over 3 months" : `About ${pluralize(Math.max(1, days), "day")}`;
  };

  return (
    <AdminPage
      title="Stock"
      need="stock.adjust"
      intro={`${pieces} pieces on the shelf, worth ${compactIDR(value)} at retail.`}
    >
      <div className="mb-4 flex flex-col-reverse gap-3 md:flex-row md:items-center md:justify-between">
        <Segments
          label="View"
          value={show}
          onChange={(v) => go({ show: v })}
          options={[
            { value: "all" as const, label: "All pieces", count: products.length },
            { value: "low" as const, label: "Running low", count: low.length },
            { value: "movements" as const, label: "Movements", count: movements.length },
          ]}
        />
        {show !== "movements" && <SearchField label="Search stock" className="w-full md:w-72" value={query} onChange={(e) => setQuery(e.target.value)} />}
      </div>
      <Panel flush>
        {show === "movements" ? (
          movements.length ? <Movements list={movements} /> : <Blank>No movements yet. Every adjustment and sale is written down here.</Blank>
        ) : list.length === 0 ? (
          <Blank>{query ? "No pieces match." : "Nothing is running low."}</Blank>
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                <th scope="col" className={th}>Piece</th>
                <th scope="col" className={cn(th, "text-right")}>In stock</th>
                <th scope="col" className={cn(th, "hidden text-right lg:table-cell")}>Sold, 30 days</th>
                <th scope="col" className={cn(th, "hidden md:table-cell")}>Lasts</th>
                <th scope="col" className={cn(th, "hidden sm:table-cell")}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className={cn(tr, "relative")}>
                  <td className={td}>
                    <div className="flex items-center gap-4">
                      <Thumb productId={p.id} className="hidden xs:block" />
                      <div className="leading-snug">
                        <span className="font-medium">{p.name}</span>
                        <span className="block text-sm text-umber">{p.id}</span>
                        <span className="block text-sm text-umber md:hidden">{cover(p)}</span>
                      </div>
                    </div>
                  </td>
                  <td className={cn(td, "whitespace-nowrap text-right")}><StockLevel product={p} /></td>
                  <td className={cn(td, "hidden text-right tabular-nums lg:table-cell")}>{sold.get(p.id)?.units ?? 0}</td>
                  <td className={cn(td, "hidden text-umber md:table-cell")}>{cover(p)}</td>
                  <td className={cn(td, "text-right")}>
                    <button
                      type="button"
                      aria-label={`Adjust ${p.name}`}
                      onClick={() => go({ open: p.id })}
                      className="link-line whitespace-nowrap after:absolute after:inset-0 after:content-['']"
                    >
                      Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
      <Drawer open={!!editing} onOpenChange={(o) => !o && go({ open: null })} title="Adjust stock">
        {editing && <Adjust key={editing.id} product={editing} history={movements.filter((m) => m.productId === editing.id)} onDone={() => go({ open: null })} />}
      </Drawer>
    </AdminPage>
  );
}

function Movements({ list }: { list: StockMovement[] }) {
  const names = new Map(CATALOGUE.map((p) => [p.id, p.name]));
  return (
    <ul>
      {list.map((m) => (
        <li key={m.id} className="flex items-center gap-4 border-t px-5 py-3 leading-snug first:border-0 sm:px-7">
          <Thumb productId={m.productId} />
          <span className="min-w-0 flex-1">
            <span className="block truncate">{names.get(m.productId)}</span>
            <span className="block text-sm text-umber">{m.reason}, {m.by}, {dateTime(m.at)}</span>
          </span>
          <Change movement={m} />
        </li>
      ))}
    </ul>
  );
}

const Change = ({ movement: m }: { movement: StockMovement }) => (
  <span className="text-right tabular-nums">
    {m.change > 0 ? "+" : "−"}{Math.abs(m.change)}
    <span className="block text-sm text-umber">{m.balance} left</span>
  </span>
);

function Adjust({ product, history, onDone }: { product: LiveProduct; history: StockMovement[]; onDone: () => void }) {
  const [count, setCount] = useState(String(product.stock));
  const [reason, setReason] = useState(REASONS[0]);
  const next = Number(count);
  const valid = count.trim() !== "" && Number.isInteger(next) && next >= 0 && next <= 9999;
  const difference = valid ? next - product.stock : 0;

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!valid || difference === 0) return;
    moveStock(product.id, difference, reason, currentStaff()?.name ?? "");
    record(`${product.name}: stock ${product.stock} to ${next}, ${reason.toLowerCase()}`, `/admin/stock?open=${product.id}`);
    toast({ title: `${product.name}: ${next} in stock`, description: reason });
    onDone();
  };

  return (
    <form noValidate onSubmit={save} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <div className="flex items-center gap-4">
          <Thumb productId={product.id} className="h-20 w-16" />
          <div>
            <h3 className="font-serif text-2xl leading-tight">{product.name}</h3>
            <p className="mt-1 text-sm text-umber">{product.stock} in stock now</p>
          </div>
        </div>
        <TextField
          label="New count"
          type="number"
          min={0}
          max={9999}
          inputMode="numeric"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          error={valid ? undefined : "Enter a whole number from 0 to 9999."}
          hint={difference ? `${difference > 0 ? "Adds" : "Removes"} ${pluralize(Math.abs(difference), "piece")}` : "Same as now"}
        />
        <div className="flex gap-2">
          {[1, 5, 10].map((n) => (
            <Button key={n} variant="outline" size="sm" onClick={() => setCount(String((valid ? next : product.stock) + n))}>+{n}</Button>
          ))}
        </div>
        <SelectField label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} options={REASONS.map((r) => ({ value: r, label: r }))} />
        {history.length > 0 && (
          <div>
            <h4 className="text-sm font-medium">Recent movements</h4>
            <ul className="mt-2">
              {history.slice(0, 6).map((m) => (
                <li key={m.id} className="flex justify-between gap-4 border-t py-2.5 leading-snug">
                  <span>{m.reason}<span className="block text-sm text-umber">{dateTime(m.at)}, {m.by}</span></span>
                  <Change movement={m} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex gap-3 border-t p-5">
        <Button type="submit" className="flex-1" disabled={!valid || difference === 0}>Save count</Button>
        <Button variant="outline" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
