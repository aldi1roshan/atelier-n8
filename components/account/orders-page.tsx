"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { EmptyState } from "@/components/ui/states";
import { getProductById } from "@/data/products";
import { orderPieces } from "@/lib/orders";
import { ordersStore } from "@/lib/stores";
import { formatDate, formatIDR, pluralize } from "@/lib/utils";
import { AccountShell } from "./account-shell";
import { OrderSummary } from "./order-summary";

export function OrdersPage() {
  const orders = ordersStore.use();
  return (
    <AccountShell title="Your orders">
      {() =>
        orders.length === 0 ? (
          <EmptyState
            className="py-12"
            title="No orders yet"
            action={
              <Button asChild>
                <Link href="/shop">Start shopping</Link>
              </Button>
            }
          >
            Complete the demo checkout once and the order will appear here.
          </EmptyState>
        ) : (
          <ul>
            {orders.map((order) => (
              <li key={order.number} className="border-b first:border-t">
                <Link
                  href={`/account/orders/${order.number}`}
                  className="group flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:gap-8"
                >
                  <span className="flex shrink-0 gap-1.5 sm:w-60">
                    {order.items.slice(0, 3).map((item) => {
                      const image = getProductById(item.productId)?.images[0];
                      return (
                        <span
                          key={item.key}
                          className="relative aspect-[4/5] w-18 overflow-hidden bg-sand"
                        >
                          {image && <Photo image={image} sizes="72px" decorative />}
                        </span>
                      );
                    })}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="link-hover font-medium">{order.number}</span>
                    <span className="mt-1 block text-umber">
                      {formatDate(order.placedAt)}, {pluralize(orderPieces(order), "piece")}
                    </span>
                  </span>
                  <span className="sm:text-right">
                    <span className="block tabular-nums">{formatIDR(order.total)}</span>
                    <span className="mt-1 block text-sm text-umber">{order.status}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )
      }
    </AccountShell>
  );
}

export function OrderDetailPage({ number }: { number: string }) {
  const order = ordersStore.use().find((o) => o.number === number);
  return (
    <AccountShell title={order ? "Order detail" : "Order not found"}>
      {() => (
        <>
          <Link href="/account/orders" className="link-line mb-10 inline-block">
            Back to orders
          </Link>
          {order ? (
            <OrderSummary order={order} />
          ) : (
            <p className="text-umber">
              {number} isn’t stored in this browser. Demo orders can’t be opened on another device.
            </p>
          )}
        </>
      )}
    </AccountShell>
  );
}
