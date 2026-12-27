"use client";

import { Plus } from "lucide-react";
import { Accordion as Primitive } from "radix-ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  title: string;
  content: ReactNode;
}

export function Accordion({
  items,
  defaultOpen,
  size = "sm",
}: {
  items: AccordionEntry[];
  defaultOpen?: string;
  size?: "sm" | "lg";
}) {
  return (
    <Primitive.Root type="single" collapsible defaultValue={defaultOpen} className="border-t">
      {items.map((item) => (
        <Primitive.Item key={item.title} value={item.title} className="border-b">
          <Primitive.Header>
            <Primitive.Trigger
              className={cn(
                "group flex w-full items-center justify-between gap-6 text-left transition-colors duration-300 hover:text-umber",
                size === "lg" ? "py-6 font-serif text-xl sm:text-2xl" : "py-4.5 font-medium",
              )}
            >
              {item.title}
              <Plus
                aria-hidden
                className="size-4.5 shrink-0 stroke-[1.25] transition-transform duration-500 ease-atelier group-data-[state=open]:rotate-[135deg]"
              />
            </Primitive.Trigger>
          </Primitive.Header>
          <Primitive.Content className="overflow-hidden data-[state=closed]:animate-[accordion-close_.4s_var(--ease-atelier)] data-[state=open]:animate-[accordion-open_.55s_var(--ease-atelier)]">
            <div className="max-w-[65ch] pb-7 text-umber">{item.content}</div>
          </Primitive.Content>
        </Primitive.Item>
      ))}
    </Primitive.Root>
  );
}
