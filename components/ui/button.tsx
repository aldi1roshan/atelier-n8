import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const button = cva(
  "group/button relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap font-medium transition-[background-color,color,border-color,transform] duration-500 ease-atelier active:scale-[0.985] disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        solid: "bg-ink text-ivory hover:bg-umber",
        light: "bg-paper text-ink hover:bg-beige",
        outline: "border border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-ivory",
        ghost: "bg-transparent text-ink hover:bg-ink/5",
      },
      size: {
        md: "h-12 px-7 text-sm",
        lg: "h-14 px-9 text-[0.9375rem]",
        sm: "h-10 px-5 text-[0.8125rem]",
        icon: "size-11",
      },
      full: { true: "w-full" },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof button> {
  asChild?: boolean;
}

export function Button({ className, variant, size, full, asChild, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      type={asChild ? undefined : (type ?? "button")}
      className={cn(button({ variant, size, full }), className)}
      {...props}
    />
  );
}
