import type { OrderTotals as Totals } from "@/lib/types";
import { formatIDR } from "@/lib/utils";

interface OrderTotalsProps {
  totals: Totals;
  promoCode?: string | null;
  shippingLabel: string;
  totalLabel?: string;
}

export function OrderTotals({
  totals,
  promoCode,
  shippingLabel,
  totalLabel = "Total",
}: OrderTotalsProps) {
  return (
    <dl className="space-y-3 tabular-nums">
      <div className="flex justify-between gap-6">
        <dt>Subtotal</dt>
        <dd>{formatIDR(totals.subtotal)}</dd>
      </div>
      {promoCode && totals.discount > 0 && (
        <div className="flex justify-between gap-6">
          <dt>Discount ({promoCode})</dt>
          <dd>−{formatIDR(totals.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between gap-6">
        <dt>
          {shippingLabel}
          <span className="block text-sm text-umber">Demo estimate</span>
        </dt>
        <dd>{totals.shipping === 0 ? "Complimentary" : formatIDR(totals.shipping)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-6 border-t border-ink/25 pt-4">
        <dt className="font-medium">{totalLabel}</dt>
        <dd className="font-serif text-2xl">{formatIDR(totals.total)}</dd>
      </div>
    </dl>
  );
}
