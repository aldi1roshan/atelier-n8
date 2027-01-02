"use client";

import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ProductGrid } from "@/components/product/product-grid";
import { RecentlyViewed } from "@/components/product/product-rows";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/states";
import { CATEGORIES, SORT_OPTIONS, getCategory, getCollection, type SortKey } from "@/data/catalog";
import {
  PRICE_BOUNDS,
  PRODUCTS,
  bestSellers,
  byNewest,
  byPopularity,
  newArrivals,
  searchProducts,
} from "@/data/products";
import { useLiveProducts } from "@/lib/catalogue";
import type { Product } from "@/lib/types";
import { cn, formatIDR, pluralize } from "@/lib/utils";
import { FilterDrawer } from "./filter-drawer";

const SORTERS: Record<SortKey, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byPopularity(a, b),
  newest: byNewest,
  popular: byPopularity,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

const SCOPES = {
  all: { pick: (list) => list, sort: "featured" },
  new: { pick: newArrivals, sort: "newest" },
  best: { pick: bestSellers, sort: "popular" },
} satisfies Record<string, { pick: (list: Product[]) => Product[]; sort: SortKey }>;

interface CatalogProps {
  scope?: keyof typeof SCOPES;
  title: string;
  intro: string;
}

/** Filters, search and sorting all live in the URL, so any view can be shared or reloaded. */
export function Catalog({ scope = "all", title, intro }: CatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { pick, sort: defaultSort } = SCOPES[scope];
  const base = pick(useLiveProducts(PRODUCTS));
  const category = getCategory(params.get("category"));
  const collection = getCollection(params.get("collection"));
  const query = params.get("q")?.trim() ?? "";
  const inStock = params.get("stock") === "in";
  const min = Number(params.get("min")) || PRICE_BOUNDS.min;
  const max = Number(params.get("max")) || PRICE_BOUNDS.max;
  const sortParam = params.get("sort") as SortKey;
  const sort: SortKey = sortParam in SORTERS ? sortParam : defaultSort;

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      if (value === null) next.delete(key);
      else next.set(key, value);
    }
    const search = next.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };

  const searched = query ? searchProducts(query, base) : base;
  const matches = searched.filter(
    (p) =>
      (!collection || p.collection === collection.slug) &&
      (!inStock || p.stock > 0) &&
      // At the bounds the filter is off, so a price set outside them still shows.
      (min <= PRICE_BOUNDS.min || p.price >= min) &&
      (max >= PRICE_BOUNDS.max || p.price <= max),
  );
  const products = matches
    .filter((p) => !category || p.category === category.slug)
    .sort(SORTERS[sort]);

  const priceFiltered = min > PRICE_BOUNDS.min || max < PRICE_BOUNDS.max;
  const candidates: (false | "" | undefined | { label: string; clear: Record<string, null> })[] = [
    query && { label: `Search: ${query}`, clear: { q: null } },
    collection && { label: collection.name, clear: { collection: null } },
    priceFiltered && {
      label: `${formatIDR(min)} to ${formatIDR(max)}`,
      clear: { min: null, max: null },
    },
    inStock && { label: "In stock", clear: { stock: null } },
  ];
  const chips = candidates.filter((chip) => !!chip);

  const clearAll = () => router.replace(pathname, { scroll: false });

  return (
    <>
      <PageHeader title={query ? "Search" : (category?.name ?? title)}>
        <p>
          {query
            ? `${pluralize(products.length, "result")} for “${query}”`
            : (category?.tagline ?? intro)}
        </p>
      </PageHeader>

      <div className="sticky top-16 z-30 border-y bg-ivory lg:top-18">
        <div className="gutter flex items-center gap-4">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar -ml-5 flex min-w-0 flex-1 gap-6 overflow-x-auto pl-5 [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.5rem),transparent)] md:gap-8"
          >
            {[{ slug: null, name: "All" }, ...CATEGORIES].map((c) => {
              const current = (category?.slug ?? null) === c.slug;
              const empty = c.slug !== null && !matches.some((p) => p.category === c.slug);
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={current}
                  disabled={empty && !current}
                  onClick={() => update({ category: c.slug })}
                  className={cn(
                    "relative h-14 shrink-0 text-sm transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-500 after:ease-atelier last:pr-6 disabled:text-taupe/60",
                    current ? "text-ink after:scale-x-100" : "text-umber after:scale-x-0 hover:text-ink",
                  )}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="flex h-14 shrink-0 items-center gap-2.5 text-sm transition-colors duration-300 hover:text-umber"
          >
            <SlidersHorizontal className="size-4 stroke-[1.5]" />
            <span>Filter</span>
          </button>
          <label className="relative hidden shrink-0 items-center text-sm md:flex">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) =>
                update({ sort: e.target.value === defaultSort ? null : e.target.value })
              }
              className="h-14 appearance-none bg-transparent pl-4 pr-6 hover:text-umber"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-0 size-4 stroke-[1.5]" />
          </label>
        </div>
      </div>

      <div className="gutter pb-28 pt-6 lg:pb-40">
        <div className="mb-8 flex min-h-9 flex-wrap items-center gap-2">
          <p role="status" className="mr-3 text-sm text-umber">
            {pluralize(products.length, "piece")}
          </p>
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              aria-label={`Remove filter ${chip.label}`}
              onClick={() => update(chip.clear)}
              className="flex min-h-9 items-center gap-2 bg-sand px-3.5 text-sm transition-colors duration-300 hover:bg-beige"
            >
              {chip.label}
              <X className="size-3.5 stroke-[1.5]" />
            </button>
          ))}
        </div>

        {products.length > 0 ? (
          <div key={params.toString()} className="page-in">
            <ProductGrid products={products} priorityCount={4} />
          </div>
        ) : (
          <EmptyState
            title="Nothing fits, yet"
            action={<Button onClick={clearAll}>Clear all filters</Button>}
          >
            {query
              ? `We couldn’t find anything for “${query}”. Try a material, a colour or a category.`
              : "No pieces match these filters together. Loosen one and look again."}
          </EmptyState>
        )}
      </div>

      <RecentlyViewed />

      <FilterDrawer
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        count={products.length}
        values={{ min, max, inStock, collection: collection?.slug ?? null, sort, defaultSort }}
        onChange={update}
        onClear={clearAll}
      />
    </>
  );
}
