import type { Metadata } from "next";
import { ProsePage } from "@/components/content/prose-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the ATELIER N°8 portfolio demonstration.",
};

export default function TermsPage() {
  return (
    <ProsePage
      title="Terms & conditions"
      intro="These terms cover the use of a portfolio demonstration. They are not terms of sale, because nothing is sold here."
      sections={[
        {
          title: "What this site is",
          body: (
            <p>
              ATELIER N°8 is a fictional brand. SHANCORE designed and built this website to show how a
              luxury fashion store could look and work. Any resemblance to a real company or person is
              unintended.
            </p>
          ),
        },
        {
          title: "No sale takes place",
          body: (
            <>
              <p>
                Products, prices, stock levels, discounts and delivery estimates are invented. Placing
                a demo order <strong>does not create a contract</strong>, a debt or an obligation for
                anyone.
              </p>
              <p>
                Demo order numbers begin with DEMO and cannot be used to claim goods, refunds or
                support.
              </p>
            </>
          ),
        },
        {
          title: "Payments are simulated",
          body: (
            <p>
              No payment provider is connected. The payment screens contain no working codes, account
              numbers or links. Please do not transfer money to anyone because of something you saw
              here.
            </p>
          ),
        },
        {
          title: "Using the site",
          body: (
            <ul>
              <li>Browse, test and share it freely.</li>
              <li>Use invented personal details if you prefer.</li>
              <li>Don’t present it as a working store or use it to mislead anyone.</li>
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
              The site is provided as it is. It may change or go offline at any time, and demo data
              saved in your browser may stop working when it does.
            </p>
          ),
        },
      ]}
    />
  );
}
