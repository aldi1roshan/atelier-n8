import type { Metadata } from "next";
import { StockAdmin } from "@/components/admin/stock";

export const metadata: Metadata = { title: "Stock" };

export default function Page() {
  return <StockAdmin />;
}
