import { ProductGridSkeleton, Skeleton } from "@/components/ui/states";

export function CatalogFallback() {
  return (
    <div className="gutter pb-28 pt-32 lg:pt-44">
      <Skeleton className="mb-24 h-20 w-2/3 max-w-xl" />
      <ProductGridSkeleton />
    </div>
  );
}
