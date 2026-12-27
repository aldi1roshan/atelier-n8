import type { Metadata } from "next";
import { PaymentPage } from "@/components/checkout/payment-page";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Payment" />
      <PaymentPage />
    </>
  );
}
