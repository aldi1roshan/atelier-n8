import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogFallback } from "@/components/catalog/catalog-fallback";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest pieces from the workroom, newest first.",
};

export default function NewArrivalsPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <Catalog scope="new" title="New arrivals" intro="The latest pieces from the workroom, newest first." />
    </Suspense>
  );
}
