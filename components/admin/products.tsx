"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { Drawer } from "@/components/ui/overlays";
import { Photo } from "@/components/ui/photo";
import { CATEGORIES, getCategory } from "@/data/catalog";
import { getProductById, searchProducts } from "@/data/products";
import { CATALOGUE, unitsSold, useOrders, within } from "@/lib/admin/data";
import { record, settingsStore, useCan } from "@/lib/admin/staff";
import { updateProduct, useAllProducts, type LiveProduct } from "@/lib/catalogue";
import type { Badge, CategorySlug } from "@/lib/types";
import { toast } from "@/lib/ui-store";
import { cn, formatIDR, pluralize } from "@/lib/utils";
import { AdminPage, Blank, Panel, SearchField, Segments, Thumb, td, th, tr } from "./ui";

const BADGES: Badge[] = ["New Arrival", "Best Seller", "Limited Edition"];

export function StockLevel({ product }: { product: LiveProduct }) {
  const { lowStock } = settingsStore.use();
  const low = product.stock <= lowStock;
  return (
    <span className={cn("tabular-nums", low && "font-medium text-alert")}>
      {product.stock === 0 ? "Sold out" : low ? `${product.stock}, low` : product.stock}
    </span>
  );
}

export function ProductsAdmin() {
  const params = useSearchParams();
  const router = useRouter();
  const products = useAllProducts(CATALOGUE);
  const sold = unitsSold(within(useOrders(), 30));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorySlug | "all" | "hidden">("all");

  const found = query.trim() ? searchProducts(query, products) : products;
  const ids = new Set(found.map((p) => p.id));
  const matches = products.filter((p) => ids.has(p.id));
  const inCategory = (c: typeof category) =>
    matches.filter((p) => (c === "all" ? true : c === "hidden" ? p.hidden : p.category === c));
  const list = inCategory(category);
  const editing = products.find((p) => p.id === params.get("open"));
  const open = (id: string | null) =>
    router.replace(id ? `/admin/products?open=${id}` : "/admin/products", { scroll: false });

  return (
    <AdminPage title="Products" need="products.edit" intro="Changes here show in the shop straight away.">
      <div className="mb-4 flex flex-col-reverse gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Segments
          label="Category"
          value={category}
          onChange={setCategory}
          options={[
            { value: "all" as const, label: "All", count: matches.length },
            ...CATEGORIES.map((c) => ({ value: c.slug, label: c.name, count: inCategory(c.slug).length })),
            { value: "hidden" as const, label: "Hidden", count: inCategory("hidden").length },
          ]}
        />
        <SearchField label="Search products" className="w-full xl:w-72" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Panel flush>
        {list.length === 0 ? (
          <Blank>{category === "hidden" ? "Every piece is on sale." : "No pieces match."}</Blank>
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                <th scope="col" className={th}>Piece</th>
                <th scope="col" className={cn(th, "hidden lg:table-cell")}>Label</th>
                <th scope="col" className={cn(th, "hidden text-right md:table-cell")}>Sold, 30 days</th>
                <th scope="col" className={cn(th, "hidden text-right sm:table-cell")}>Stock</th>
                <th scope="col" className={cn(th, "text-right")}>Price</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className={cn(tr, "relative")}>
                  <td className={td}>
                    <div className="flex items-center gap-4">
                      <Thumb productId={p.id} className={cn(p.hidden && "opacity-45")} />
                      <div className="leading-snug">
                        <button type="button" onClick={() => open(p.id)} className="text-left font-medium after:absolute after:inset-0 after:content-['']">
                          {p.name}
                        </button>
                        <span className="block text-sm text-umber">
                          {p.hidden ? "Hidden from the shop" : `${getCategory(p.category)?.name}, ${p.id}`}
                        </span>
                        <span className="block text-sm sm:hidden">Stock: <StockLevel product={p} /></span>
                      </div>
                    </div>
                  </td>
                  <td className={cn(td, "hidden text-umber lg:table-cell")}>{p.badges.join(", ")}</td>
                  <td className={cn(td, "hidden text-right tabular-nums md:table-cell")}>{sold.get(p.id)?.units ?? 0}</td>
                  <td className={cn(td, "hidden text-right sm:table-cell")}><StockLevel product={p} /></td>
                  <td className={cn(td, "whitespace-nowrap text-right tabular-nums")}>{formatIDR(p.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
      <Drawer open={!!editing} onOpenChange={(o) => !o && open(null)} title="Edit piece">
        {editing && <Editor key={editing.id} product={editing} units={sold.get(editing.id)?.units ?? 0} onDone={() => open(null)} />}
      </Drawer>
    </AdminPage>
  );
}

function Editor({ product, units, onDone }: { product: LiveProduct; units: number; onDone: () => void }) {
  const can = useCan();
  const original = getProductById(product.id)!;
  const [price, setPrice] = useState(String(product.price));
  const [badges, setBadges] = useState<Badge[]>(product.badges);
  const [visible, setVisible] = useState(!product.hidden);
  const [error, setError] = useState("");
  const amount = Number(price.replace(/\D/g, ""));

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (amount < 10_000 || amount > 1_000_000_000) {
      setError("Enter a price between Rp 10.000 and Rp 1.000.000.000.");
      return;
    }
    updateProduct(product.id, { price: amount, badges, hidden: !visible });
    const href = `/admin/products?open=${product.id}`;
    if (amount !== product.price) record(`${product.name}: price changed from ${formatIDR(product.price)} to ${formatIDR(amount)}`, href);
    if (visible === product.hidden) record(`${product.name} is ${visible ? "back in" : "hidden from"} the shop`, href);
    if (badges.join() !== product.badges.join()) record(`${product.name}: labels updated`, href);
    toast({ title: "Saved", description: `${product.name} is up to date in the shop.` });
    onDone();
  };

  return (
    <form noValidate onSubmit={save} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-7 overflow-y-auto p-6">
        <div className="flex gap-5">
          <div className="relative aspect-[4/5] w-28 shrink-0 bg-sand">
            <Photo image={product.images[0]} sizes="112px" decorative />
          </div>
          <div>
            <h3 className="font-serif text-2xl leading-tight">{product.name}</h3>
            <p className="mt-1.5 text-sm text-umber">{product.id}, {pluralize(units, "piece")} sold in 30 days</p>
            <Link href={`/products/${product.slug}`} target="_blank" className="link-line mt-3 inline-flex items-center gap-1.5 text-sm">
              See it in the shop <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
          </div>
        </div>
        <TextField
          label="Price in rupiah"
          inputMode="numeric"
          value={amount ? amount.toLocaleString("id-ID") : ""}
          error={error}
          hint={amount !== original.price ? `Original price ${formatIDR(original.price)}` : undefined}
          onChange={(e) => {
            setPrice(e.target.value);
            setError("");
          }}
        />
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Labels</legend>
          {BADGES.map((badge) => (
            <label key={badge} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="size-4 accent-ink"
                checked={badges.includes(badge)}
                onChange={(e) => setBadges(BADGES.filter((b) => (b === badge ? e.target.checked : badges.includes(b))))}
              />
              {badge}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">In the shop</legend>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="checkbox" className="size-4 accent-ink" checked={visible} onChange={(e) => setVisible(e.target.checked)} />
            Show this piece and let clients buy it
          </label>
        </fieldset>
        {can("stock.adjust") && (
          <p className="border-t pt-5">
            Stock: <StockLevel product={product} />.{" "}
            <Link href={`/admin/stock?open=${product.id}`} className="link-line">Adjust stock</Link>
          </p>
        )}
      </div>
      <div className="flex gap-3 border-t p-5">
        <Button type="submit" className="flex-1">Save changes</Button>
        <Button variant="outline" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
