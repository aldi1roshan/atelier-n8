"use client";

import { Slider } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/overlays";
import { COLLECTIONS, SORT_OPTIONS, type SortKey } from "@/data/catalog";
import { PRICE_BOUNDS } from "@/data/products";
import { cn, formatIDR, pluralize } from "@/lib/utils";

const STEP = 50_000;

type Patch = Record<string, string | null>;

interface FilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  count: number;
  values: {
    min: number;
    max: number;
    inStock: boolean;
    collection: string | null;
    sort: SortKey;
    defaultSort: SortKey;
  };
  onChange: (patch: Patch) => void;
  onClear: () => void;
}

export function FilterDrawer({
  open,
  onOpenChange,
  count,
  values,
  onChange,
  onClear,
}: FilterDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Filter and sort">
      <div className="flex-1 space-y-10 overflow-y-auto overscroll-contain px-6 py-8">
        <PriceRange
          key={`${values.min}-${values.max}`}
          min={values.min}
          max={values.max}
          onCommit={(min, max) =>
            onChange({
              min: min > PRICE_BOUNDS.min ? String(min) : null,
              max: max < PRICE_BOUNDS.max ? String(max) : null,
            })
          }
        />

        <Group legend="Collection">
          <Choice
            type="radio"
            name="collection"
            checked={!values.collection}
            onChange={() => onChange({ collection: null })}
          >
            All collections
          </Choice>
          {COLLECTIONS.map((c) => (
            <Choice
              key={c.slug}
              type="radio"
              name="collection"
              checked={values.collection === c.slug}
              onChange={() => onChange({ collection: c.slug })}
            >
              {c.name}
            </Choice>
          ))}
        </Group>

        <Group legend="Availability">
          <Choice
            type="checkbox"
            checked={values.inStock}
            onChange={() => onChange({ stock: values.inStock ? null : "in" })}
          >
            In stock only
          </Choice>
        </Group>

        <Group legend="Sort by">
          {SORT_OPTIONS.map((o) => (
            <Choice
              key={o.value}
              type="radio"
              name="sort"
              checked={values.sort === o.value}
              onChange={() => onChange({ sort: o.value === values.defaultSort ? null : o.value })}
            >
              {o.label}
            </Choice>
          ))}
        </Group>
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-3 border-t bg-paper px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
        <Button variant="outline" onClick={onClear}>
          Clear all
        </Button>
        <Button onClick={() => onOpenChange(false)}>Show {pluralize(count, "piece")}</Button>
      </div>
    </Drawer>
  );
}

function PriceRange({
  min,
  max,
  onCommit,
}: {
  min: number;
  max: number;
  onCommit: (min: number, max: number) => void;
}) {
  const [range, setRange] = useState([min, max]);
  const thumb =
    "block size-6 cursor-grab rounded-full border border-ink bg-paper transition-transform duration-300 hover:scale-110 active:cursor-grabbing";
  return (
    <fieldset>
      <legend className="font-serif text-xl">Price</legend>
      <p className="mt-2 flex justify-between text-sm tabular-nums text-umber">
        <span>{formatIDR(range[0])}</span>
        <span>{formatIDR(range[1])}</span>
      </p>
      <Slider.Root
        className="relative mt-4 flex h-8 touch-none select-none items-center"
        min={PRICE_BOUNDS.min}
        max={PRICE_BOUNDS.max}
        step={STEP}
        minStepsBetweenThumbs={20}
        value={range}
        onValueChange={setRange}
        onValueCommit={([a, b]) => onCommit(a, b)}
      >
        <Slider.Track className="relative h-px flex-1 bg-ink/25">
          <Slider.Range className="absolute -top-px h-[3px] bg-ink" />
        </Slider.Track>
        <Slider.Thumb aria-label="Minimum price" className={thumb} />
        <Slider.Thumb aria-label="Maximum price" className={thumb} />
      </Slider.Root>
    </fieldset>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 font-serif text-xl">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Choice({
  type,
  name,
  checked,
  onChange,
  children,
}: {
  type: "radio" | "checkbox";
  name?: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3.5">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={cn(
          "grid size-4.5 place-items-center border border-ink/40 transition-colors duration-300 after:size-2 after:scale-0 after:bg-ink after:transition-transform after:duration-300 peer-checked:border-ink peer-checked:after:scale-100 peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink",
          type === "radio" && "rounded-full after:rounded-full",
        )}
      />
      {children}
    </label>
  );
}
