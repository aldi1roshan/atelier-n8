import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface OptionCardProps {
  name: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
  onSelect: () => void;
  title: string;
  description: string;
  aside?: ReactNode;
  icon?: ReactNode;
}

/** A full-width radio, used for delivery and payment methods. */
export function OptionCard({
  name,
  value,
  checked,
  disabled,
  onSelect,
  title,
  description,
  aside,
  icon,
}: OptionCardProps) {
  return (
    <label
      className={cn(
        "flex min-h-18 items-center gap-4 border bg-paper px-5 py-4 transition-[border-color,box-shadow] duration-300 has-[:focus-visible]:outline-[1.5px] has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-ink",
        checked ? "border-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : "border-ink/20",
        disabled ? "cursor-not-allowed bg-transparent text-umber" : "cursor-pointer hover:border-ink",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "grid size-4.5 shrink-0 place-items-center rounded-full border border-ink/40 after:size-2 after:scale-0 after:rounded-full after:bg-ink after:transition-transform after:duration-300 peer-checked:border-ink peer-checked:after:scale-100",
          disabled && "opacity-40",
        )}
      />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{title}</span>
        <span className="block text-sm text-umber">{description}</span>
      </span>
      {aside && <span className="shrink-0 text-right text-sm tabular-nums">{aside}</span>}
      {icon && <span className="shrink-0 text-umber [&_svg]:size-5.5 [&_svg]:stroke-[1.25]">{icon}</span>}
    </label>
  );
}
