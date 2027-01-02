"use client";

import { useRouter } from "next/navigation";
import { useState, type KeyboardEvent } from "react";
import { Modal } from "@/components/ui/overlays";
import { CATALOGUE, clientsFrom, useOrders } from "@/lib/admin/data";
import { useCan } from "@/lib/admin/staff";
import { searchProducts } from "@/data/products";
import { formatIDR } from "@/lib/utils";

interface Hit {
  key: string;
  kind: string;
  title: string;
  detail: string;
  href: string;
}

export function GlobalSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Search the admin" className="max-w-xl sm:mb-auto sm:mt-[12vh]">
      <Results onDone={() => onOpenChange(false)} />
    </Modal>
  );
}

function Results({ onDone }: { onDone: () => void }) {
  const router = useRouter();
  const can = useCan();
  const orders = useOrders();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const q = query.trim().toLowerCase();

  const hits: Hit[] = [];
  if (q.length > 1) {
    if (can("orders.view")) {
      orders
        .filter((o) => o.number.toLowerCase().includes(q) || o.customer.fullName.toLowerCase().includes(q))
        .slice(0, 4)
        .forEach((o) =>
          hits.push({ key: o.number, kind: "Order", title: o.number, detail: `${o.customer.fullName}, ${o.status.toLowerCase()}`, href: `/admin/orders/${o.number}` }),
        );
    }
    if (can("customers.view")) {
      clientsFrom(orders)
        .filter((c) => `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q))
        .slice(0, 3)
        .forEach((c) =>
          hits.push({ key: c.email, kind: "Client", title: c.name, detail: c.city, href: `/admin/clients?open=${encodeURIComponent(c.email)}` }),
        );
    }
    if (can("products.edit")) {
      searchProducts(q, CATALOGUE)
        .slice(0, 4)
        .forEach((p) =>
          hits.push({ key: p.id, kind: "Product", title: p.name, detail: formatIDR(p.price), href: `/admin/products?open=${p.id}` }),
        );
    }
  }

  const open = (hit?: Hit) => {
    if (!hit) return;
    onDone();
    router.push(hit.href);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setSelected((i) => (hits.length ? (i + step + hits.length) % hits.length : 0));
    }
    if (e.key === "Enter") open(hits[selected]);
  };

  return (
    <div>
      <input
        autoFocus
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelected(0);
        }}
        onKeyDown={onKey}
        aria-label="Search orders, clients and products"
        placeholder="Order, client or product"
        className="h-16 w-full border-b bg-transparent px-6 text-lg outline-none placeholder:text-umber/80"
      />
      <ul className="max-h-[50vh] overflow-y-auto py-2">
        {hits.map((hit, i) => (
          <li key={hit.key}>
            <button
              type="button"
              onClick={() => open(hit)}
              onPointerMove={() => setSelected(i)}
              data-selected={i === selected}
              className="flex w-full items-baseline gap-4 px-6 py-3 text-left data-[selected=true]:bg-sand"
            >
              <span className="w-16 shrink-0 text-sm text-umber">{hit.kind}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{hit.title}</span>
              <span className="truncate text-sm text-umber">{hit.detail}</span>
            </button>
          </li>
        ))}
        {hits.length === 0 && (
          <li role="status" className="px-6 py-6 text-umber">
            {q.length > 1 ? `Nothing found for “${query.trim()}”.` : "Type a name, an order number or a product."}
          </li>
        )}
      </ul>
    </div>
  );
}
