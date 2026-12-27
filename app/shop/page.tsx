import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogFallback } from "@/components/catalog/catalog-fallback";

export const metadata: Metadata = {
  title: "Shop",
  description: "The whole house on one floor: clothing, leather goods, watches, accessories and fragrance.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <Catalog scope="all" title="Everything" intro="The whole house on one floor: clothing, leather goods, watches, accessories and fragrance." />
    </Suspense>
  );
}
