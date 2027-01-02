import type { Metadata } from "next";
import { TeamAdmin } from "@/components/admin/team";

export const metadata: Metadata = { title: "Team and roles" };

export default function Page() {
  return <TeamAdmin />;
}
