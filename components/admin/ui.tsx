"use client";

import { Ban, Check, CircleDot, Clock, Lock, Package, Search, Truck } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import { getProductById } from "@/data/products";
import { RANGES, type Range } from "@/lib/admin/data";
import { useCan, type Permission } from "@/lib/admin/staff";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/** The frame of every admin page: title, actions, and a check that the role may see it. */
export function AdminPage({
  title,
  intro,
  actions,
  need,
  children,
}: {
  title: string;
  intro?: ReactNode;
  actions?: ReactNode;
  need?: Permission;
  children: ReactNode;
}) {
  const can = useCan();
  const allowed = !need || can(need);
  return (
    <div className="mx-auto w-full max-w-[90rem] px-5 pb-20 pt-8 md:px-8 lg:px-10 lg:pt-10 print:hidden">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h1 className="display text-4xl lg:text-[2.75rem]">{title}</h1>
          {intro && allowed && <p className="mt-2.5 max-w-xl text-umber">{intro}</p>}
        </div>
        {allowed && actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
      </div>
      {allowed ? (
        children
      ) : (
        <div className="bg-paper px-6 py-20 text-center">
          <Lock aria-hidden className="mx-auto size-6 stroke-1" />
          <h2 className="mt-4 font-serif text-2xl">This page isn’t part of your role</h2>
          <p className="mx-auto mt-2 max-w-sm text-umber">
            The owner can give you access from Team and roles.
          </p>
          <Link href="/admin" className="link-line mt-6 inline-block">
            Back to overview
          </Link>
        </div>
      )}
    </div>
  );
}

export function Panel({
  title,
  aside,
  children,
  className,
  flush,
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Lets a table or list run to the panel's edges. */
  flush?: boolean;
}) {
  return (
    <section aria-label={title} className={cn("min-w-0 bg-paper", className)}>
      {title && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
          <h2 className="font-serif text-xl">{title}</h2>
          {aside && <div className="text-sm text-umber">{aside}</div>}
        </div>
      )}
      <div className={cn(!flush && "px-5 pb-6 sm:px-7 sm:pb-7", !flush && !title && "pt-5 sm:pt-7")}>
        {children}
      </div>
    </section>
  );
}

const STATUS = {
  "Awaiting payment": { icon: Clock, tone: "text-[#8f5b0c]" },
  Confirmed: { icon: CircleDot, tone: "text-ink" },
  Packed: { icon: Package, tone: "text-[#3a5f80]" },
  Shipped: { icon: Truck, tone: "text-[#3a5f80]" },
  Delivered: { icon: Check, tone: "text-[#3f6b46]" },
  Cancelled: { icon: Ban, tone: "text-alert" },
} satisfies Record<OrderStatus, { icon: typeof Clock; tone: string }>;

export function Status({ value }: { value: OrderStatus }) {
  const { icon: Icon, tone } = STATUS[value];
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle text-sm">
      <Icon aria-hidden className={cn("size-4 stroke-[1.5]", tone)} />
      {value}
    </span>
  );
}

/** A quiet row of choices: ranges, filters and tabs. */
export function Segments<T extends string | number>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("no-scrollbar flex max-w-full gap-6 overflow-x-auto", className)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="h-11 shrink-0 border-b border-transparent text-sm text-umber transition-colors duration-300 hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
        >
          {option.label}
          {option.count !== undefined && (
            <span className="ml-1.5 tabular-nums text-taupe">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export const RangePicker = ({ value, onChange }: { value: Range; onChange: (r: Range) => void }) => (
  <Segments
    label="Period"
    value={value}
    onChange={onChange}
    options={RANGES.map((r) => ({ value: r, label: `${r} days` }))}
  />
);

export function SearchField({ label, className, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 stroke-[1.5] text-umber" />
      <input
        type="search"
        placeholder={label}
        className="h-11 w-full border border-ink/20 bg-paper pl-10 pr-3 text-base transition-colors placeholder:text-umber/80 hover:border-ink/45 focus:border-ink focus:outline-none sm:text-sm"
        {...props}
      />
    </label>
  );
}

export function Thumb({ productId, className }: { productId: string; className?: string }) {
  const image = getProductById(productId)?.images[0];
  return (
    <span className={cn("relative block h-14 w-11 shrink-0 overflow-hidden bg-sand", className)}>
      {image && <Photo image={image} sizes="64px" decorative />}
    </span>
  );
}

export const th = "px-3 py-3 text-left text-sm font-normal text-umber first:pl-5 last:pr-5 sm:first:pl-7 sm:last:pr-7";
export const td = "px-3 py-3.5 align-middle first:pl-5 last:pr-5 sm:first:pl-7 sm:last:pr-7";
export const tr = "border-t transition-colors duration-200 hover:bg-ivory/70";

export function Blank({ children }: { children: ReactNode }) {
  return <p className="border-t px-7 py-14 text-center text-umber">{children}</p>;
}

/** "Show more" under a long list. */
export function More({ shown, total, onMore }: { shown: number; total: number; onMore: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t px-5 py-4 text-sm text-umber sm:px-7">
      <span role="status">
        Showing {Math.min(shown, total)} of {total}
      </span>
      {shown < total && (
        <button type="button" onClick={onMore} className="link-line text-ink">
          Show more
        </button>
      )}
    </div>
  );
}
