import { Wordmark } from "@/components/ui/wordmark";

/**
 * Stands where a QRIS code would be. It is a woven figure eight with no finder
 * patterns, no modules and no data, so no scanner can read it.
 */
export function PaymentEmblem() {
  const rings = Array.from({ length: 7 }, (_, i) => i);
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-72 overflow-hidden border border-ink/20 bg-ivory"
    >
      <svg viewBox="0 0 240 240" className="absolute inset-0 size-full text-beige">
        <g fill="none" stroke="currentColor" strokeWidth="2.5">
          {rings.map((i) => (
            <g key={i}>
              <circle cx="120" cy="78" r={12 + i * 11} />
              <circle cx="120" cy="162" r={12 + i * 11} />
            </g>
          ))}
        </g>
      </svg>
      <span className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center bg-ink py-3 text-ivory">
        <Wordmark className="text-lg" />
      </span>
    </div>
  );
}
