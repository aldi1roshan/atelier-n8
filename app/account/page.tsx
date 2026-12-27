import type { Metadata } from "next";
import { ProfilePage } from "@/components/account/profile-page";

export const metadata: Metadata = { title: "Demo Account", robots: { index: false } };

export default function Page() {
  return <ProfilePage />;
}
