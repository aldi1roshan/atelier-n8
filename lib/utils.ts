import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["2xs"] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a whole-rupiah amount as "Rp 4.250.000". */
export function formatIDR(amount: number) {
  return `Rp\u00A0${Math.round(amount).toLocaleString("id-ID")}`;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function pluralize(count: number, one: string, many = `${one}s`) {
  return `${count} ${count === 1 ? one : many}`;
}

/** Swaps in non-breaking hyphens, so "Top-Handle" never splits across two lines. */
export const keepHyphens = (text: string) => text.replaceAll("-", "\u2011");
