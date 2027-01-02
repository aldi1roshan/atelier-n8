"use client";

import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { checkPromo } from "@/lib/pricing";
import { promoLabel, promoStore } from "@/lib/promos";
import { setPromoCode } from "@/lib/stores";

export function PromoForm({ subtotal, promoCode }: { subtotal: number; promoCode: string | null }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const codes = promoStore.use().filter((p) => p.active);
  const applied = promoCode ? checkPromo(promoCode, subtotal) : null;

  const apply = (code: string) => {
    const result = checkPromo(code, subtotal);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError("");
    setValue("");
    setPromoCode(result.promo.code);
  };

  if (promoCode && applied) {
    return (
      <div role="status" className="flex items-center justify-between gap-4 bg-sand py-2 pl-4 pr-1.5">
        <div className="py-1">
          <p className="font-medium">{promoCode}</p>
          <p className={applied.ok ? "text-sm text-umber" : "text-sm text-alert"}>
            {applied.ok ? promoLabel(applied.promo) : applied.message}
          </p>
        </div>
        <button
          type="button"
          aria-label={`Remove promo code ${promoCode}`}
          onClick={() => setPromoCode(null)}
          className="grid size-10 shrink-0 place-items-center hover:text-umber"
        >
          <X className="size-4 stroke-[1.5]" />
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        apply(value);
      }}
    >
      <label htmlFor="promo" className="mb-2 block text-sm font-medium">
        Promo code
      </label>
      <div className="flex">
        <input
          id="promo"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          autoComplete="off"
          autoCapitalize="characters"
          aria-invalid={error ? true : undefined}
          aria-describedby="promo-note"
          className="h-12 min-w-0 flex-1 border border-r-0 border-ink/20 bg-paper px-4 text-base uppercase transition-colors focus:border-ink focus:outline-none aria-invalid:border-alert sm:text-sm"
        />
        <Button type="submit" className="px-6">
          Apply
        </Button>
      </div>
      <p
        id="promo-note"
        role={error ? "alert" : undefined}
        className={error ? "mt-2 text-sm text-alert" : "mt-2 text-sm text-umber"}
      >
        {error || (
          <>
            {codes.length > 0 && "Available codes: "}
            {codes.map((p, i) => (
              <span key={p.code}>
                {i > 0 && ", "}
                <button
                  type="button"
                  title={promoLabel(p)}
                  onClick={() => apply(p.code)}
                  className="link-hover py-1 text-ink"
                >
                  {p.code}
                </button>
              </span>
            ))}
          </>
        )}
      </p>
    </form>
  );
}
