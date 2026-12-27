import type { Metadata } from "next";
import { OrderDetailPage } from "@/components/account/orders-page";

export const metadata: Metadata = { title: "Demo Order", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ number: string }> }) {
  return <OrderDetailPage number={decodeURIComponent((await params).number)} />;
}
