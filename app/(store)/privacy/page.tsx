import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/content/prose-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What this site stores in your browser, and what it does not collect.",
};

export default function PrivacyPage() {
  return (
    <ProsePage
      title="Privacy policy"
      intro="A short policy, because the site collects very little. It describes how the site actually behaves."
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
              <p>These are saved in your browser’s local storage:</p>
              <ul>
                <li>the contents of your bag and any promo code;</li>
                <li>your wishlist and recently viewed pieces;</li>
                <li>the name, email and phone number in your profile;</li>
                <li>checkout details you have typed, including the address;</li>
                <li>your orders;</li>
                <li>messages and newsletter sign-ups you submit.</li>
              </ul>
              <p>
                Anyone who uses the same browser could see them. If you share a device, clear them when you finish.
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
                account page
              </Link>{" "}
              and choose “Clear my data”, or clear this site’s data in your browser settings. Either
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
              What you type in the newsletter and contact forms is kept in your browser, like the rest. It is not sent to us.
            </p>
          ),
        },
      ]}
    />
  );
}
