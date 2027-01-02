import type { Metadata } from "next";
import { ProsePage } from "@/components/content/prose-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the ATELIER N°8 website.",
};

export default function TermsPage() {
  return (
    <ProsePage
      title="Terms & conditions"
      intro="These terms cover the use of this website, a concept store by SHANCORE. They are not terms of sale."
      sections={[
        {
          title: "What this site is",
          body: (
            <p>
              ATELIER N°8 is a concept brand. SHANCORE designed and built this website to show how a
              luxury fashion store could look and work. Any resemblance to a real company or person is
              unintended.
            </p>
          ),
        },
        {
          title: "Orders",
          body: (
            <>
              <p>
                The collection, its prices and its delivery times are part of the concept. Orders are not fulfilled, and placing one <strong>does not create a contract</strong>, a debt or an obligation for
                anyone.
              </p>
              <p>
                Order numbers cannot be used to claim goods, refunds or
                support.
              </p>
            </>
          ),
        },
        {
          title: "Payments",
          body: (
            <p>
              No payment is collected on this site. The payment screens contain no payment codes, account numbers or links. Please do not transfer money to anyone because of something you saw
              here.
            </p>
          ),
        },
        {
          title: "Using the site",
          body: (
            <ul>
              <li>Browse, test and share it freely.</li>
              <li>You don’t need to give real personal details.</li>
              <li>Don’t use it to mislead anyone.</li>
            </ul>
          ),
        },
        {
          title: "Images and design",
          body: (
            <p>
              The design, code and copy belong to SHANCORE. Photographs belong to their photographers
              and are used under the licences of the libraries that published them.
            </p>
          ),
        },
        {
          title: "Availability",
          body: (
            <p>
              The site is provided as it is. It may change or go offline at any time, and data saved in your browser may stop working when it does.
            </p>
          ),
        },
      ]}
    />
  );
}
