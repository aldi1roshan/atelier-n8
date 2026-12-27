import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/content/prose-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What this portfolio demo stores in your browser, and what it does not collect.",
};

export default function PrivacyPage() {
  return (
    <ProsePage
      title="Privacy policy"
      intro="A short policy, because the site collects very little. It describes how this demonstration actually behaves."
      sections={[
        {
          title: "What we collect",
          body: (
            <p>
              Nothing is sent to us. The site has no database, no user accounts, no analytics and no
              advertising trackers. The company that hosts the site may keep standard technical logs,
              such as IP addresses, to run its service.
            </p>
          ),
        },
        {
          title: "What stays in your browser",
          body: (
            <>
              <p>To make the demo useful, these are saved in your browser’s local storage:</p>
              <ul>
                <li>the contents of your bag and any promo code;</li>
                <li>your wishlist and recently viewed pieces;</li>
                <li>the name, email and phone number in your demo profile;</li>
                <li>checkout details you have typed, including the address;</li>
                <li>demo orders.</li>
              </ul>
              <p>
                Anyone who uses the same browser could see them. If you share a device, use invented
                details.
              </p>
            </>
          ),
        },
        {
          title: "How to delete it",
          body: (
            <p>
              Open the{" "}
              <Link href="/account" className="link-line text-ink">
                demo account
              </Link>{" "}
              and choose “Clear demo data”, or clear this site’s data in your browser settings. Either
              one removes everything immediately.
            </p>
          ),
        },
        {
          title: "Payment information",
          body: (
            <p>
              We never ask for a card number, bank account, PIN or password. If a page that looks like
              this one asks for any of them, it isn’t ours.
            </p>
          ),
        },
        {
          title: "Forms",
          body: (
            <p>
              The newsletter and contact forms are demonstrations. What you type is checked in your
              browser and then discarded.
            </p>
          ),
        },
      ]}
    />
  );
}
