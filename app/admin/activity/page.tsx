import type { Metadata } from "next";
import { ActivityAdmin } from "@/components/admin/activity";

export const metadata: Metadata = { title: "Activity" };

export default function Page() {
  return <ActivityAdmin />;
}
