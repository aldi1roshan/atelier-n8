import { cn } from "@/lib/utils";

/** The ATELIER N°8 wordmark, set entirely in type. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="ATELIER N°8"
      className={cn("inline-flex items-baseline whitespace-nowrap font-serif leading-none", className)}
    >
      <span aria-hidden className="tracking-[0.2em]">
        ATELIER
      </span>
      <span aria-hidden className="ml-[0.18em] inline-flex items-baseline">
        N
        <span className="relative -top-[0.02em] ml-[0.02em]">°</span>
        <span className="ml-[0.03em] italic">8</span>
      </span>
    </span>
  );
}
