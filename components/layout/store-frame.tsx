import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SearchPanel } from "@/components/layout/search-panel";
import { QuickView } from "@/components/product/quick-view";

/** Header, footer and panels shared by every customer-facing page. The admin has its own shell. */
export function StoreFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[70vh] overflow-x-clip">
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <SearchPanel />
      <QuickView />
    </>
  );
}
