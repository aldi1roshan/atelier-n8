import type { Metadata } from "next";
import { CartPage } from "@/components/cart/cart-page";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Your Bag" };

export default function Page() {
  return (
    <>
      <PageHeader title="Your bag" />
      <CartPage />
    </>
  );
}
