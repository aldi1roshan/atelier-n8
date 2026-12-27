"use client";

import { Banknote, ChevronDown, Landmark, QrCode, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { OrderTotals } from "@/components/cart/order-totals";
import { PromoForm } from "@/components/cart/promo-form";
import { Button } from "@/components/ui/button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/field";
import { EmptyState, LinesSkeleton, Skeleton } from "@/components/ui/states";
import { PAYMENT_METHODS, PROVINCES, SHIPPING_METHODS, zoneFor } from "@/data/commerce";
import { createOrderNumber, shippingName, toOrderItems } from "@/lib/orders";
import { useHydrated } from "@/lib/persistent-store";
import { computeTotals } from "@/lib/pricing";
import { cartStore, checkoutStore, customerStore, pendingOrderStore } from "@/lib/stores";
import type { CheckoutForm, PaymentMethodId } from "@/lib/types";
import { cn, formatIDR } from "@/lib/utils";
import { formatPhone, validateCheckout, validateField, type FormErrors } from "@/lib/validation";
import { DemoNotice } from "./demo-notice";
import { OptionCard } from "./option-card";
import { OrderLines } from "./order-lines";

const PAYMENT_ICONS: Record<PaymentMethodId, ReactNode> = {
  qris: <QrCode />,
  "virtual-account": <Landmark />,
  "e-wallet": <Wallet />,
  cod: <Banknote />,
};

const PROVINCE_OPTIONS = Object.keys(PROVINCES).map((p) => ({ value: p, label: p }));

export function CheckoutPage() {
  const hydrated = useHydrated();
  const { lines } = cartStore.use();

  if (!hydrated) {
    return (
      <div className="gutter grid gap-16 pb-32 lg:grid-cols-[1.5fr_1fr]">
        <LinesSkeleton count={4} />
        <Skeleton className="h-120" />
      </div>
    );
  }
  if (lines.length === 0) {
    return (
      <EmptyState
        className="pb-32"
        title="There’s nothing to check out"
        action={
          <Button asChild>
            <Link href="/shop">Continue shopping</Link>
          </Button>
        }
      >
        Add a piece to your bag and come back. Any details you have typed are saved on this device.
      </EmptyState>
    );
  }
  return <CheckoutFlow />;
}

function CheckoutFlow() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const { lines, promoCode } = cartStore.use();
  const draft = checkoutStore.use();
  const customer = customerStore.use();
  const [errors, setErrors] = useState<FormErrors>({});
  const [paymentError, setPaymentError] = useState(false);

  // A signed-in demo profile fills whatever the shopper hasn't touched.
  const form: CheckoutForm = {
    ...draft.form,
    fullName: draft.form.fullName || customer?.name || "",
    email: draft.form.email || customer?.email || "",
    phone: draft.form.phone || customer?.phone || "",
  };

  const zone = zoneFor(form.province, form.city);
  const pricingZone = zone ?? "jabodetabek";
  const chosen = SHIPPING_METHODS.find((m) => m.id === draft.shippingMethod);
  // Same-day falls back to regular if the address moves out of range.
  const method = chosen?.estimate[pricingZone] ? chosen.id : "regular";
  const totals = computeTotals(lines, promoCode, method, pricingZone);
  const items = toOrderItems(lines);

  const setField = (field: keyof CheckoutForm, value: string) => {
    checkoutStore.set((d) => ({ ...d, form: { ...d.form, [field]: value } }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const bind = (field: keyof CheckoutForm) => ({
    name: field,
    value: form[field],
    error: errors[field],
    onChange: (e: { target: { value: string } }) => setField(field, e.target.value),
    onBlur: () => {
      if (form[field]) setErrors((e) => ({ ...e, [field]: validateField(field, form[field]) }));
    },
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateCheckout(form);
    const noPayment = !draft.paymentMethod;
    setErrors(found);
    setPaymentError(noPayment);

    const firstInvalid = Object.keys(found)[0] ?? (noPayment ? "payment" : null);
    if (firstInvalid || !draft.paymentMethod) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    pendingOrderStore.set({
      number: createOrderNumber(),
      placedAt: new Date().toISOString(),
      status: "Awaiting demo payment",
      items,
      promoCode: totals.promo?.code ?? null,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      shippingMethod: method,
      paymentMethod: draft.paymentMethod,
      customer: { ...form, phone: formatPhone(form.phone) },
    });
    router.push("/checkout/payment");
  };

  const summary = (
    <>
      <OrderLines items={items} />
      <div className="my-7 border-y py-6">
        <PromoForm subtotal={totals.subtotal} promoCode={promoCode} />
      </div>
      <OrderTotals
        totals={totals}
        promoCode={totals.promo?.code}
        shippingLabel={shippingName(method)}
        totalLabel="Grand total"
      />
    </>
  );

  return (
    <div className="gutter grid items-start gap-12 pb-32 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <details className="group -mb-2 border-y lg:hidden">
        <summary className="flex min-h-16 list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2">
            Order summary
            <ChevronDown className="size-4 stroke-[1.5] transition-transform duration-500 group-open:rotate-180" />
          </span>
          <span className="font-medium tabular-nums">{formatIDR(totals.total)}</span>
        </summary>
        <div className="pb-7 pt-2">{summary}</div>
      </details>

      <form ref={formRef} noValidate onSubmit={submit} className="space-y-14">
        <Section title="Contact">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Full name"
              autoComplete="name"
              className="sm:col-span-2"
              {...bind("fullName")}
            />
            <TextField label="Email" type="email" autoComplete="email" {...bind("email")} />
            <TextField
              label="Mobile number"
              type="tel"
              autoComplete="tel"
              placeholder="0812 3456 7890"
              {...bind("phone")}
            />
          </div>
        </Section>

        <Section title="Delivery address">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Street address"
              autoComplete="street-address"
              placeholder="Street name, number, RT/RW"
              className="sm:col-span-2"
              {...bind("street")}
            />
            <SelectField
              label="Province"
              options={PROVINCE_OPTIONS}
              placeholder="Select a province"
              autoComplete="address-level1"
              {...bind("province")}
              onChange={(e) => {
                setField("province", e.target.value);
                setField("city", "");
              }}
            />
            <TextField
              label="City or regency"
              autoComplete="address-level2"
              placeholder="Kota or Kabupaten"
              suggestions={PROVINCES[form.province]}
              {...bind("city")}
            />
            <TextField
              label="District"
              autoComplete="address-level3"
              placeholder="Kecamatan"
              {...bind("district")}
            />
            <TextField
              label="Postal code"
              inputMode="numeric"
              maxLength={5}
              autoComplete="postal-code"
              placeholder="12190"
              {...bind("postalCode")}
            />
            <TextAreaField
              label="Delivery notes"
              optional
              placeholder="Building access, a landmark, a good time to call"
              className="sm:col-span-2"
              {...bind("notes")}
            />
          </div>
        </Section>

        <Section
          title="Delivery method"
          note={
            zone
              ? "Fees and delivery times are demo estimates."
              : "Fees and times are demo estimates for Jakarta until you add an address."
          }
        >
          <div role="radiogroup" aria-label="Delivery method" className="space-y-3">
            {SHIPPING_METHODS.map((option) => {
              const estimate = option.estimate[pricingZone];
              const free = totals.promo?.type === "shipping";
              return (
                <OptionCard
                  key={option.id}
                  name="shipping"
                  value={option.id}
                  checked={method === option.id}
                  disabled={!estimate}
                  onSelect={() => checkoutStore.set((d) => ({ ...d, shippingMethod: option.id }))}
                  title={option.name}
                  description={estimate ? option.description : "Only available within Jabodetabek"}
                  aside={
                    estimate && (
                      <>
                        <span className="block font-medium">
                          {free ? "Complimentary" : formatIDR(option.fee[pricingZone])}
                        </span>
                        <span className="text-umber">{estimate}</span>
                      </>
                    )
                  }
                />
              );
            })}
          </div>
        </Section>

        <Section title="Payment method" note="Every method below is simulated.">
          <div
            role="radiogroup"
            aria-label="Payment method"
            aria-describedby={paymentError ? "payment-error" : undefined}
            className="space-y-3"
          >
            {PAYMENT_METHODS.map((option) => (
              <OptionCard
                key={option.id}
                name="payment"
                value={option.id}
                checked={draft.paymentMethod === option.id}
                onSelect={() => {
                  checkoutStore.set((d) => ({ ...d, paymentMethod: option.id }));
                  setPaymentError(false);
                }}
                title={`${option.name} (demo only)`}
                description={option.description}
                icon={PAYMENT_ICONS[option.id]}
              />
            ))}
          </div>
          {paymentError && (
            <p id="payment-error" role="alert" className="mt-3 text-sm text-alert">
              Choose a payment method to continue.
            </p>
          )}
        </Section>

        <div>
          <DemoNotice className="mb-4">
            You’ll see a sample payment screen next. Nothing is charged.
          </DemoNotice>
          <Button type="submit" full size="lg">
            Continue to demo payment
          </Button>
          {Object.values(errors).some(Boolean) && (
            <p role="alert" className="mt-4 text-sm text-alert">
              Some details need another look. They are marked above.
            </p>
          )}
          <p className="mt-4 text-sm text-umber">
            Your details stay in this browser and are never sent to a server.
          </p>
        </div>
      </form>

      <aside
        aria-label="Order summary"
        className="hidden bg-paper p-9 lg:sticky lg:top-28 lg:block"
      >
        <h2 className="mb-7 font-serif text-2xl">Order summary</h2>
        {summary}
      </aside>
    </div>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl sm:text-3xl">{title}</h2>
      {note && <p className="mt-1.5 text-umber">{note}</p>}
      <div className={cn(note ? "mt-6" : "mt-7")}>{children}</div>
    </section>
  );
}
