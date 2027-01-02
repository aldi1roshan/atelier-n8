import type { Metadata } from "next";
import { ClientsAdmin } from "@/components/admin/clients";

export const metadata: Metadata = { title: "Clients" };

export default function Page() {
  return <ClientsAdmin />;
}
