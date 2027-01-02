"use client";

import Link from "next/link";
import { CloseButton, Modal } from "@/components/ui/overlays";
import { Photo } from "@/components/ui/photo";
import { catalogueStore, liveProductById } from "@/lib/catalogue";
import { closeQuickView, useUI } from "@/lib/ui-store";
import { formatIDR } from "@/lib/utils";
import { PurchaseForm } from "./purchase-form";

export function QuickView() {
  const { quickViewId } = useUI();
  catalogueStore.use();
  const product = quickViewId ? liveProductById(quickViewId) : undefined;

  return (
    <Modal
      open={!!product}
      onOpenChange={(open) => !open && closeQuickView()}
      title={product ? `Quick view: ${product.name}` : "Quick view"}
      className="max-w-5xl"
    >
      {product && (
        <div className="grid md:grid-cols-2">
          <CloseButton className="absolute right-2 top-2 z-10 bg-ivory/80 hover:bg-ivory" />
          <div className="relative aspect-[5/4] bg-sand md:aspect-auto md:min-h-150">
            <Photo image={product.images[0]} sizes="(min-width: 768px) 32rem, 100vw" />
          </div>
          <div className="p-6 sm:p-10">
            <h2 className="display pr-8 text-3xl sm:text-4xl">{product.name}</h2>
            <p className="mt-3 text-lg tabular-nums">{formatIDR(product.price)}</p>
            <p className="mb-8 mt-4 text-umber">{product.short}</p>
            <PurchaseForm key={product.id} product={product} onAdded={closeQuickView} />
            <Link
              href={`/products/${product.slug}`}
              onClick={closeQuickView}
              className="link-line mt-8 inline-block"
            >
              View full details
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}
