"use client";

import { Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { SelectField, TextField } from "@/components/ui/field";
import { Drawer } from "@/components/ui/overlays";
import { compactIDR, counts, useOrders, within } from "@/lib/admin/data";
import { record } from "@/lib/admin/staff";
import { promoLabel, promoStore, type Promo } from "@/lib/promos";
import { toast } from "@/lib/ui-store";
import { cn, formatIDR, pluralize } from "@/lib/utils";
import { AdminPage, Blank } from "./ui";

export function PromotionsAdmin() {
  const promos = promoStore.use();
  const orders = within(useOrders(), 90).filter(counts);
  const [creating, setCreating] = useState(false);

  const toggle = (promo: Promo) => {
    promoStore.set((all) => all.map((p) => (p.code === promo.code ? { ...p, active: !p.active } : p)));
    record(`${promo.code} ${promo.active ? "paused" : "switched on"}`, "/admin/promotions");
    toast({ title: promo.active ? `${promo.code} is paused` : `${promo.code} is live`, description: promo.active ? "The shop no longer accepts it." : "Clients can use it now." });
  };

  return (
    <AdminPage
      title="Promotions"
      need="promos.manage"
      intro="Codes clients can enter in their bag. Use is counted over the last 90 days."
      actions={<Button size="sm" onClick={() => setCreating(true)}><Plus /> New code</Button>}
    >
      {promos.length === 0 && <div className="bg-paper"><Blank>No codes yet.</Blank></div>}
      <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {promos.map((promo) => {
          const used = orders.filter((o) => o.promoCode === promo.code);
          return (
            <li key={promo.code} className="flex flex-col bg-paper">
              <div className={cn("flex-1 p-6 sm:p-7", !promo.active && "opacity-55")}>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="break-all font-serif text-3xl tracking-wide">{promo.code}</h2>
                  <span className="mt-1.5 shrink-0 text-sm">{promo.active ? "Live" : "Paused"}</span>
                </div>
                <p className="mt-2 text-umber">{promoLabel(promo)}</p>
                <dl className="mt-7 grid grid-cols-3 gap-4">
                  <div><dt className="text-sm text-umber">Used</dt><dd className="text-lg">{pluralize(used.length, "time")}</dd></div>
                  <div><dt className="text-sm text-umber">Brought in</dt><dd className="text-lg">{compactIDR(used.reduce((s, o) => s + o.total, 0))}</dd></div>
                  <div><dt className="text-sm text-umber">Given away</dt><dd className="text-lg">{promo.type === "shipping" ? "Delivery" : compactIDR(used.reduce((s, o) => s + o.discount, 0))}</dd></div>
                </dl>
              </div>
              <div className="flex gap-2 border-t p-3">
                <Button size="sm" variant="ghost" onClick={() => toggle(promo)}>{promo.active ? "Pause" : "Switch on"}</Button>
                <ConfirmDialog
                  trigger={<Button size="sm" variant="ghost" className="text-alert">Remove</Button>}
                  title={`Remove ${promo.code}?`}
                  description="Clients will no longer be able to use it. Past orders keep their discount."
                  confirmLabel="Remove code"
                  onConfirm={() => {
                    promoStore.set((all) => all.filter((p) => p.code !== promo.code));
                    record(`${promo.code} removed`, "/admin/promotions");
                    toast({ title: `${promo.code} removed` });
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <Drawer open={creating} onOpenChange={setCreating} title="New code">
        <CodeForm onDone={() => setCreating(false)} />
      </Drawer>
    </AdminPage>
  );
}

const digits = (text: string) => Number(text.replace(/\D/g, ""));
const grouped = (n: number) => (n ? n.toLocaleString("id-ID") : "");

function CodeForm({ onDone }: { onDone: () => void }) {
  const [code, setCode] = useState("");
  const [type, setType] = useState<Promo["type"]>("percent");
  const [value, setValue] = useState(0);
  const [minimum, setMinimum] = useState(0);
  const [errors, setErrors] = useState<{ code?: string; value?: string }>({});

  const save = (event: FormEvent) => {
    event.preventDefault();
    const found: typeof errors = {};
    if (!/^[A-Z0-9]{3,16}$/.test(code)) found.code = "Use 3 to 16 letters and numbers, without spaces.";
    else if (promoStore.get().some((p) => p.code === code)) found.code = "This code already exists.";
    if (type === "percent" && (value < 1 || value > 80)) found.value = "Enter a percentage from 1 to 80.";
    if (type === "amount" && value < 1_000) found.value = "Enter an amount of at least Rp 1.000.";
    setErrors(found);
    if (found.code || found.value) return;
    const base = { code, minimum, active: true, label: "" };
    const promo: Promo = type === "shipping" ? { ...base, type } : { ...base, type, value };
    promoStore.set((all) => [{ ...promo, label: promoLabel(promo) }, ...all]);
    record(`${code} created: ${promoLabel(promo)}`, "/admin/promotions");
    toast({ title: `${code} is live`, description: promoLabel(promo) });
    onDone();
  };

  return (
    <form noValidate onSubmit={save} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto p-6">
        <TextField label="Code" autoComplete="off" value={code} error={errors.code} hint="What clients type, for example LEBARAN15" onChange={(e) => setCode(e.target.value.toUpperCase().replace(/\s/g, ""))} />
        <SelectField
          label="Benefit"
          value={type}
          onChange={(e) => {
            setType(e.target.value as Promo["type"]);
            setValue(0);
          }}
          options={[
            { value: "percent", label: "Percentage off" },
            { value: "amount", label: "Fixed amount off" },
            { value: "shipping", label: "Complimentary delivery" },
          ]}
        />
        {type !== "shipping" && (
          <TextField label={type === "percent" ? "Percentage" : "Amount in rupiah"} inputMode="numeric" value={grouped(value)} error={errors.value} onChange={(e) => setValue(digits(e.target.value))} />
        )}
        <TextField label="Minimum order in rupiah" optional inputMode="numeric" value={grouped(minimum)} hint={minimum ? `Applies to orders over ${formatIDR(minimum)}` : "Applies to every order"} onChange={(e) => setMinimum(digits(e.target.value))} />
      </div>
      <div className="flex gap-3 border-t p-5">
        <Button type="submit" className="flex-1">Create code</Button>
        <Button variant="outline" onClick={onDone}>Cancel</Button>
      </div>
    </form>
  );
}
