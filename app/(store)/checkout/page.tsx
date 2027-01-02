import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout/checkout-page";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Checkout">
        <p>A few details, and your pieces are almost on their way.</p>
      </PageHeader>
      <CheckoutPage />
    </>
  );
}
