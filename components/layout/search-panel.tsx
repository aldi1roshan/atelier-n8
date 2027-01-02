"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CloseButton, Drawer } from "@/components/ui/overlays";
import { Photo } from "@/components/ui/photo";
import { PRODUCTS, bestSellers, searchProducts } from "@/data/products";
import { useLiveProducts } from "@/lib/catalogue";
import { closePanel, useUI } from "@/lib/ui-store";
import { formatIDR, pluralize } from "@/lib/utils";

const SUGGESTIONS = ["Cashmere", "Noir", "Leather", "Silk", "Gold", "Sandalwood"];

function SearchContent() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const live = useLiveProducts(PRODUCTS);
  const results = searchProducts(trimmed, live);
  const shown = (trimmed ? results : bestSellers(live)).slice(0, 4);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    closePanel();
  };

  return (
    <div className="gutter overflow-y-auto pb-12 pt-6 lg:pb-16 lg:pt-10">
      <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b border-ink">
        <Search aria-hidden className="size-6 shrink-0 stroke-[1.25]" />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
          placeholder="What are you looking for?"
          className="display h-16 min-w-0 flex-1 bg-transparent text-2xl outline-none placeholder:text-taupe sm:text-4xl lg:h-20 [&::-webkit-search-cancel-button]:hidden"
        />
        <CloseButton label="Close search" />
      </form>

      <div className="mt-6 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setQuery(s)}
            className="min-h-10 border border-ink/20 px-4 text-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-10">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <p role="status" className="text-umber">
            {!trimmed
              ? "Popular right now"
              : results.length
                ? `${pluralize(results.length, "piece")} for “${trimmed}”`
                : `Nothing matches “${trimmed}”. Try a material, a colour or a category.`}
          </p>
          {results.length > 4 && (
            <Link
              href={`/shop?q=${encodeURIComponent(trimmed)}`}
              onClick={closePanel}
              className="link-line shrink-0"
            >
              View all
            </Link>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-x-6">
          {shown.map((product) => (
            <li key={product.id}>
              <Link href={`/products/${product.slug}`} onClick={closePanel} className="group block">
                <div className="relative aspect-square overflow-hidden bg-sand">
                  <Photo
                    image={product.images[0]}
                    sizes="(min-width: 1024px) 23vw, 45vw"
                    className="group-hover:scale-[1.03]"
                    decorative
                  />
                </div>
                <p className="mt-3 leading-snug">{product.name}</p>
                <p className="mt-0.5 text-sm text-umber">{formatIDR(product.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SearchPanel() {
  const { panel } = useUI();
  return (
    <Drawer
      side="top"
      title="Search"
      hideHeader
      open={panel === "search"}
      onOpenChange={(open) => !open && closePanel()}
    >
      <SearchContent />
    </Drawer>
  );
}
