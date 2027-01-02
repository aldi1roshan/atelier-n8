import type { Metadata } from "next";
import { OrderAdmin } from "@/components/admin/order-detail";

export const metadata: Metadata = { title: "Order" };

export default async function Page({ params }: { params: Promise<{ number: string }> }) {
  return <OrderAdmin number={decodeURIComponent((await params).number)} />;
}
