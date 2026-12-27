import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/content/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { RevealImage } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Questions about sizing, care, orders or repairs. The ATELIER N°8 client care demo.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us">
        <p>Ask about a fit, a repair or a gift. A person at the table would normally answer.</p>
      </PageHeader>
      <div className="gutter grid gap-16 pb-32 pt-6 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <ContactForm />
        <div>
          <RevealImage className="aspect-[4/3]">
            <Photo image={SITE_IMAGES.contact} sizes="(min-width: 1024px) 40vw, 100vw" />
          </RevealImage>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="font-serif text-xl">Client care hours</dt>
              <dd className="mt-1 text-umber">Monday to Saturday, 09.00 to 18.00 WIB</dd>
            </div>
            <div>
              <dt className="font-serif text-xl">The boutique</dt>
              <dd className="mt-1 text-umber">
                Imagined for central Jakarta, behind a door with a number eight on it. There is no
                physical address to visit.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-xl">Quick answers</dt>
              <dd className="mt-1 text-umber">
                Most questions are covered in the{" "}
                <Link href="/faq" className="link-line text-ink">
                  FAQ
                </Link>{" "}
                or under{" "}
                <Link href="/shipping-returns" className="link-line text-ink">
                  Shipping & Returns
                </Link>
                .
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
