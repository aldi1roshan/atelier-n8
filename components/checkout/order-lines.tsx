import { variantLabel } from "@/components/cart/cart-line";
import { Photo } from "@/components/ui/photo";
import { getProductById } from "@/data/products";
import type { OrderItem } from "@/lib/types";
import { formatIDR } from "@/lib/utils";

export function OrderLines({ items }: { items: OrderItem[] }) {
  return (
    <ul className="space-y-5">
      {items.map((item) => {
        const image = getProductById(item.productId)?.images[0];
        return (
          <li key={item.key} className="flex gap-4">
            <div className="relative aspect-[4/5] w-18 shrink-0 overflow-hidden bg-sand">
              {image && <Photo image={image} sizes="72px" decorative />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <p className="font-medium leading-snug">{item.name}</p>
              {variantLabel(item) && (
                <p className="mt-0.5 text-sm text-umber">{variantLabel(item)}</p>
              )}
              <p className="mt-1.5 flex justify-between gap-4 text-sm tabular-nums">
                <span className="text-umber">Quantity {item.quantity}</span>
                <span>{formatIDR(item.unitPrice * item.quantity)}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
