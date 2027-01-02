"use client";

import { Download, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/field";
import { Drawer } from "@/components/ui/overlays";
import {
  PRIVATE_CLIENT_AT,
  ago,
  clientNotes,
  clientsFrom,
  compactIDR,
  counts,
  downloadCSV,
  unitsSold,
  useOrders,
  type Client,
} from "@/lib/admin/data";
import { initials } from "@/lib/admin/staff";
import { toast } from "@/lib/ui-store";
import { cn, formatDate, formatIDR, pluralize } from "@/lib/utils";
import { AdminPage, Blank, More, Panel, SearchField, Segments, Status, Thumb, td, th, tr } from "./ui";

const TIERS = ["Private client", "Returning", "New"] as const;
const PAGE = 20;

export function ClientsAdmin() {
  const params = useSearchParams();
  const router = useRouter();
  const clients = clientsFrom(useOrders());
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<Client["tier"] | "All">("All");
  const [limit, setLimit] = useState(PAGE);

  const q = query.trim().toLowerCase();
  const found = clients.filter((c) => !q || `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q));
  const list = tier === "All" ? found : found.filter((c) => c.tier === tier);
  const opened = clients.find((c) => c.email === params.get("open"));
  const open = (email: string | null) =>
    router.replace(email ? `/admin/clients?open=${encodeURIComponent(email)}` : "/admin/clients", { scroll: false });

  return (
    <AdminPage
      title="Clients"
      need="customers.view"
      intro={`Everyone who has ordered in the last six months. Private clients have spent ${compactIDR(PRIVATE_CLIENT_AT)} or more.`}
      actions={
        <Button
          variant="outline"
          size="sm"
          disabled={list.length === 0}
          onClick={() =>
            downloadCSV("atelier-n8-clients", ["Name", "Email", "Phone", "City", "Group", "Orders", "Spent (IDR)", "Last order"],
              list.map((c) => [c.name, c.email, c.phone, c.city, c.tier, c.orders.length, c.spent, c.last]))
          }
        >
          <Download /> Export CSV
        </Button>
      }
    >
      <div className="mb-4 flex flex-col-reverse gap-3 md:flex-row md:items-center md:justify-between">
        <Segments
          label="Group"
          value={tier}
          onChange={setTier}
          options={[
            { value: "All" as const, label: "All", count: found.length },
            ...TIERS.map((t) => ({ value: t, label: t === "Private client" ? "Private clients" : t, count: found.filter((c) => c.tier === t).length })),
          ]}
        />
        <SearchField label="Search clients" className="w-full md:w-72" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Panel flush>
        {list.length === 0 ? (
          <Blank>No clients match.</Blank>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr>
                  <th scope="col" className={th}>Client</th>
                  <th scope="col" className={cn(th, "hidden md:table-cell")}>City</th>
                  <th scope="col" className={cn(th, "hidden lg:table-cell")}>Group</th>
                  <th scope="col" className={cn(th, "hidden text-right sm:table-cell")}>Orders</th>
                  <th scope="col" className={cn(th, "hidden lg:table-cell")}>Last order</th>
                  <th scope="col" className={cn(th, "text-right")}>Spent</th>
                </tr>
              </thead>
              <tbody>
                {list.slice(0, limit).map((c) => (
                  <tr key={c.email} className={cn(tr, "relative")}>
                    <td className={td}>
                      <div className="flex items-center gap-4">
                        <span aria-hidden className={cn("hidden size-10 shrink-0 place-items-center rounded-full text-xs font-medium xs:grid", c.tier === "Private client" ? "bg-ink text-ivory" : "bg-sand")}>
                          {initials(c.name)}
                        </span>
                        <div className="min-w-0 leading-snug">
                          <button type="button" onClick={() => open(c.email)} className="text-left font-medium after:absolute after:inset-0 after:content-['']">{c.name}</button>
                          <span className="block break-all text-sm text-umber">{c.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className={cn(td, "hidden text-umber md:table-cell")}>{c.city}</td>
                    <td className={cn(td, "hidden text-umber lg:table-cell")}>{c.tier}</td>
                    <td className={cn(td, "hidden text-right tabular-nums sm:table-cell")}>{c.orders.length}</td>
                    <td className={cn(td, "hidden text-umber lg:table-cell")}>{ago(c.last)}</td>
                    <td className={cn(td, "whitespace-nowrap text-right tabular-nums")}>{formatIDR(c.spent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <More shown={Math.min(limit, list.length)} total={list.length} onMore={() => setLimit(limit + PAGE)} />
          </>
        )}
      </Panel>
      <Drawer open={!!opened} onOpenChange={(o) => !o && open(null)} title="Client">
        {opened && <ClientCard key={opened.email} client={opened} />}
      </Drawer>
    </AdminPage>
  );
}

function ClientCard({ client }: { client: Client }) {
  const saved = clientNotes.use()[client.email] ?? "";
  const [note, setNote] = useState(saved);
  const favourites = [...unitsSold(client.orders)].sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 4);
  const paid = client.orders.filter(counts).length;
  return (
    <div className="flex-1 space-y-8 overflow-y-auto p-6">
      <div>
        <h3 className="display text-4xl">{client.name}</h3>
        <p className="mt-2 text-umber">{client.tier}, client since {formatDate(client.first)}</p>
        <p className="mt-4 break-words">{client.email}<br />{client.phone}<br />{client.city}, {client.province}</p>
        <Button asChild variant="outline" size="sm" className="mt-5">
          <a href={`mailto:${client.email}`}><Mail /> Write an email</a>
        </Button>
      </div>
      <dl className="grid grid-cols-3 gap-4 border-y py-5">
        {[
          ["Spent", compactIDR(client.spent)],
          ["Orders", String(client.orders.length)],
          ["Average", compactIDR(paid ? client.spent / paid : 0)],
        ].map(([label, value]) => (
          <div key={label}><dt className="text-sm text-umber">{label}</dt><dd className="mt-0.5 text-lg">{value}</dd></div>
        ))}
      </dl>
      {favourites.length > 0 && (
        <div>
          <h4 className="font-serif text-lg">In their wardrobe</h4>
          <div className="mt-3 flex gap-2">
            {favourites.map(([id]) => <Thumb key={id} productId={id} className="h-24 w-19" />)}
          </div>
        </div>
      )}
      <div>
        <TextAreaField label="Notes about this client" placeholder="Sizes, preferences, occasions" value={note} onChange={(e) => setNote(e.target.value)} />
        <Button
          size="sm"
          variant="outline"
          className="mt-3"
          disabled={note === saved}
          onClick={() => {
            clientNotes.set((all) => ({ ...all, [client.email]: note }));
            toast({ title: "Note saved" });
          }}
        >
          Save note
        </Button>
      </div>
      <div>
        <h4 className="font-serif text-lg">{pluralize(client.orders.length, "order")}</h4>
        <ul className="mt-2">
          {client.orders.slice(0, 12).map((o) => (
            <li key={o.number} className="border-t">
              <Link href={`/admin/orders/${o.number}`} className="flex items-center justify-between gap-4 py-3 leading-snug hover:text-umber">
                <span>{o.number}<span className="block text-sm text-umber">{formatDate(o.placedAt)}</span></span>
                <span className="text-right"><span className="tabular-nums">{formatIDR(o.total)}</span><span className="block"><Status value={o.status} /></span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
