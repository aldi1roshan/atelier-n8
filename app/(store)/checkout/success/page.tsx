import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessPage } from "@/components/checkout/success-page";

export const metadata: Metadata = { title: "Order Confirmed", robots: { index: false } };

export default function Page() {
  return (
    <Suspense>
      <SuccessPage />
    </Suspense>
  );
}
