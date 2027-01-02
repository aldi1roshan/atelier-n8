import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogFallback } from "@/components/catalog/catalog-fallback";

export const metadata: Metadata = {
  title: "Best Sellers",
  description: "What our clients return for, ranked by how often they do.",
};

export default function BestSellersPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <Catalog scope="best" title="Best sellers" intro="What our clients return for, ranked by how often they do." />
    </Suspense>
  );
}
