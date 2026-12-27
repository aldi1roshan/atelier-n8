import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout/checkout-page";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Checkout">
        <p>A working demonstration. Use invented details if you prefer; nothing leaves your browser.</p>
      </PageHeader>
      <CheckoutPage />
    </>
  );
}
