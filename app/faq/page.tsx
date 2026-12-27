import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Accordion } from "@/components/ui/accordion";
import { FAQ } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about the ATELIER N°8 demo, sizing, orders, payment and delivery.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Questions" />
      <div className="gutter space-y-20 pb-32">
        {FAQ.map((group, i) => (
          <section key={group.topic} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="display text-3xl lg:text-4xl">{group.topic}</h2>
            <Accordion
              size="lg"
              items={group.items}
              defaultOpen={i === 0 ? group.items[0].title : undefined}
            />
          </section>
        ))}
        <p className="text-base">
          Still wondering?{" "}
          <Link href="/contact" className="link-line">
            Write to us
          </Link>
        </p>
      </div>
    </>
  );
}
