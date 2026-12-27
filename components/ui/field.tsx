"use client";

import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
}

const control =
  "w-full border border-ink/20 bg-paper px-4 text-base text-ink transition-[border-color,box-shadow] duration-300 placeholder:text-umber/70 hover:border-ink/45 focus:border-ink focus:shadow-[inset_0_0_0_1px_var(--color-ink)] focus:outline-none aria-invalid:border-alert sm:text-[0.9375rem]";

function useField(error?: string, hint?: string) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return { id, describedBy };
}

function FieldShell({
  id,
  label,
  error,
  hint,
  optional,
  className,
  children,
}: FieldShellProps & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex justify-between gap-3 text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-umber">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-sm text-umber">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  hint,
  optional,
  className,
  suggestions,
  ...props
}: FieldShellProps & { suggestions?: string[] } & Omit<ComponentProps<"input">, "id">) {
  const { id, describedBy } = useField(error, hint);
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        list={suggestions?.length ? `${id}-list` : undefined}
        className={cn(control, "h-13")}
        {...props}
      />
      {!!suggestions?.length && (
        <datalist id={`${id}-list`}>
          {suggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      )}
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  error,
  hint,
  optional,
  className,
  ...props
}: FieldShellProps & Omit<ComponentProps<"textarea">, "id">) {
  const { id, describedBy } = useField(error, hint);
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <textarea
        id={id}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(control, "resize-y py-3.5")}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  error,
  hint,
  optional,
  className,
  options,
  placeholder,
  ...props
}: FieldShellProps & {
  options: { value: string; label: string }[];
  placeholder?: string;
} & Omit<ComponentProps<"select">, "id">) {
  const { id, describedBy } = useField(error, hint);
  return (
    <FieldShell {...{ id, label, error, hint, optional, className }}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(control, "h-13 appearance-none pr-11")}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 stroke-[1.5]"
        />
      </div>
    </FieldShell>
  );
}
