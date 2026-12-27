/**
 * Stands where a QRIS code would be. It is a woven figure eight with no finder
 * patterns, no modules and no data, so no scanner can read it.
 */
export function DemoOrnament() {
  const rings = Array.from({ length: 7 }, (_, i) => i);
  return (
    <figure className="mx-auto w-full max-w-72">
      <div className="relative aspect-square overflow-hidden border border-ink/20 bg-ivory">
        <svg viewBox="0 0 240 240" aria-hidden className="absolute inset-0 size-full text-beige">
          <g fill="none" stroke="currentColor" strokeWidth="2.5">
            {rings.map((i) => (
              <g key={i}>
                <circle cx="120" cy="78" r={12 + i * 11} />
                <circle cx="120" cy="162" r={12 + i * 11} />
              </g>
            ))}
          </g>
        </svg>
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-ink py-2.5 text-center text-sm font-semibold tracking-[0.04em] text-ivory">
          DEMO ONLY
        </span>
      </div>
      <figcaption className="mt-3 text-center text-sm text-umber">
        An ornament, not a QR code. It cannot be scanned.
      </figcaption>
    </figure>
  );
}
