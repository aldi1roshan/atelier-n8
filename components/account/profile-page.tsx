"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { TextField } from "@/components/ui/field";
import { orderPieces } from "@/lib/orders";
import { clearAllData } from "@/lib/persistent-store";
import { customerStore, ordersStore, wishlistStore } from "@/lib/stores";
import type { Customer } from "@/lib/types";
import { toast } from "@/lib/ui-store";
import { formatDate, formatIDR, pluralize } from "@/lib/utils";
import { isEmail, isIndonesianMobile } from "@/lib/validation";
import { AccountShell } from "./account-shell";

export function ProfilePage() {
  return <AccountShell title="Your account">{(c) => <Profile customer={c} />}</AccountShell>;
}

function Profile({ customer }: { customer: Customer }) {
  const [draft, setDraft] = useState(customer);
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "phone", string>>>({});
  const orders = ordersStore.use();
  const wishlist = wishlistStore.use();
  const latest = orders[0];

  const save = (event: FormEvent) => {
    event.preventDefault();
    const found = {
      name: draft.name.trim().length < 2 ? "Enter a name." : undefined,
      email: isEmail(draft.email) ? undefined : "Enter a valid email address.",
      phone:
        !draft.phone || isIndonesianMobile(draft.phone)
          ? undefined
          : "Use an Indonesian mobile number, for example 0812 3456 7890.",
    };
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    customerStore.set({ ...draft, name: draft.name.trim(), email: draft.email.trim() });
    toast({ title: "Profile saved", description: "Your details are up to date." });
  };

  const field = (key: "name" | "email" | "phone") => ({
    value: draft[key],
    error: errors[key],
    onChange: (e: { target: { value: string } }) => setDraft({ ...draft, [key]: e.target.value }),
  });

  return (
    <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
      <section aria-labelledby="details-title">
        <h2 id="details-title" className="font-serif text-2xl sm:text-3xl">
          Your details
        </h2>
        <p className="mt-2 text-umber">
          These fill in the checkout for you. With us since {formatDate(customer.since)}.
        </p>
        <form noValidate onSubmit={save} className="mt-8 grid gap-5 sm:grid-cols-2">
          <TextField label="Name" autoComplete="name" className="sm:col-span-2" {...field("name")} />
          <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
          <TextField
            label="Mobile number"
            type="tel"
            optional
            autoComplete="tel"
            placeholder="0812 3456 7890"
            {...field("phone")}
          />
          <div className="sm:col-span-2">
            <Button type="submit">Save details</Button>
          </div>
        </form>
      </section>

      <div className="space-y-12">
        <section aria-labelledby="latest-title">
          <h2 id="latest-title" className="font-serif text-2xl sm:text-3xl">
            Latest order
          </h2>
          {latest ? (
            <div className="mt-5 bg-paper p-6">
              <p className="font-medium">{latest.number}</p>
              <p className="mt-1 text-umber">
                {formatDate(latest.placedAt)}, {pluralize(orderPieces(latest), "piece")},{" "}
                {formatIDR(latest.total)}
              </p>
              <Link href={`/account/orders/${latest.number}`} className="link-line mt-4 inline-block">
                View order
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-umber">
              No orders yet.{" "}
              <Link href="/shop" className="link-line text-ink">
                Start shopping
              </Link>
            </p>
          )}
        </section>

        <section aria-labelledby="saved-title">
          <h2 id="saved-title" className="font-serif text-2xl sm:text-3xl">
            Wishlist
          </h2>
          <p className="mt-4 text-umber">
            {wishlist.length ? `${pluralize(wishlist.length, "piece")} saved. ` : "Nothing saved yet. "}
            <Link href="/wishlist" className="link-line text-ink">
              Open wishlist
            </Link>
          </p>
        </section>

        <section aria-labelledby="session-title" className="border-t pt-8">
          <h2 id="session-title" className="sr-only">
            Session
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => {
                customerStore.reset();
                toast({ title: "You’re signed out" });
              }}
            >
              Sign out
            </Button>
            <ConfirmDialog
              trigger={<Button variant="ghost">Clear my data</Button>}
              title="Clear all your data?"
              description="This removes your profile, orders, wishlist, bag, checkout details and messages from this browser, and returns the shop to its original state. It can’t be undone."
              confirmLabel="Clear everything"
              onConfirm={() => {
                clearAllData();
                toast({ title: "Your data has been cleared" });
              }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
