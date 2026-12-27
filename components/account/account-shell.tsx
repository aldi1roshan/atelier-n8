"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Skeleton } from "@/components/ui/states";
import { useHydrated } from "@/lib/persistent-store";
import { customerStore } from "@/lib/stores";
import type { DemoCustomer } from "@/lib/types";
import { SignIn } from "./sign-in";

const TABS = [
  { href: "/account", label: "Profile" },
  { href: "/account/orders", label: "Orders" },
  { href: "/wishlist", label: "Wishlist" },
];

/** Shows the demo sign-in until there is a demo customer, then the account frame. */
export function AccountShell({
  title,
  children,
}: {
  title: string;
  children: (customer: DemoCustomer) => ReactNode;
}) {
  const hydrated = useHydrated();
  const pathname = usePathname();
  const customer = customerStore.use();

  if (!hydrated) {
    return (
      <div className="gutter pb-32 pt-32 lg:pt-44">
        <Skeleton className="mb-12 h-20 max-w-md" />
        <Skeleton className="h-80" />
      </div>
    );
  }
  if (!customer) return <SignIn />;

  return (
    <>
      <PageHeader title={title}>
        <p>This is a demo account. It exists only in this browser.</p>
      </PageHeader>
      <div className="gutter pb-32">
        <nav aria-label="Account" className="mb-12 flex gap-8 border-b">
          {TABS.map((tab) => {
            const current =
              tab.href === "/account" ? pathname === tab.href : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={current ? "page" : undefined}
                className="-mb-px border-b border-transparent py-4 text-umber transition-colors duration-300 hover:text-ink aria-[current=page]:border-ink aria-[current=page]:text-ink"
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
        {children(customer)}
      </div>
    </>
  );
}
