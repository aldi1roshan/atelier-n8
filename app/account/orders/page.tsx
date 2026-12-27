import type { Metadata } from "next";
import { OrdersPage } from "@/components/account/orders-page";

export const metadata: Metadata = { title: "Demo Orders", robots: { index: false } };

export default function Page() {
  return <OrdersPage />;
}
