"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
  size?: "sm" | "lg";
}

export function QuantityStepper({ value, max, onChange, label, size = "sm" }: QuantityStepperProps) {
  const button = cn(
    "grid place-items-center transition-colors duration-300 hover:bg-ink/5 disabled:opacity-30",
    size === "lg" ? "h-14 w-12" : "size-10",
  );
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-ink/20">
      <button
        type="button"
        aria-label="Decrease quantity"
        className={button}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus className="size-3.5 stroke-[1.5]" />
      </button>
      <span aria-live="polite" className="w-7 text-center tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className={button}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus className="size-3.5 stroke-[1.5]" />
      </button>
    </div>
  );
}
