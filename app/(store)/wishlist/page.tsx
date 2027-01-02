import type { Metadata } from "next";
import { WishlistPage } from "@/components/account/wishlist-page";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Wishlist" };

export default function Page() {
  return (
    <>
      <PageHeader title="Wishlist" />
      <div className="gutter pb-32">
        <WishlistPage />
      </div>
    </>
  );
}
