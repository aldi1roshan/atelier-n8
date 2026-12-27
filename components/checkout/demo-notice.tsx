import { cn } from "@/lib/utils";

/** The label every simulated payment surface carries. */
export function DemoNotice({ children, className }: { children?: string; className?: string }) {
  return (
    <div role="note" className={cn("bg-ink px-5 py-3.5 text-center text-ivory", className)}>
      <p className="text-sm font-semibold tracking-[0.04em]">DEMO PAYMENT — NO REAL TRANSACTION</p>
      {children && <p className="mt-1 text-sm text-beige">{children}</p>}
    </div>
  );
}
