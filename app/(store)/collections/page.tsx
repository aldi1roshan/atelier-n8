import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal, RevealImage } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { COLLECTIONS } from "@/data/catalog";
import { PRODUCTS } from "@/data/products";
import { cn, pluralize } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Collections",
  description: "The Quiet Season, Atelier Noir and Objects of Habit: three collections by ATELIER N°8.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader title="Our collections">
        <p>
          We keep three collections. One follows the season, one is permanent and black, and one is
          for the things you use every day.
        </p>
      </PageHeader>
      <div className="gutter space-y-24 pb-32 pt-6 lg:space-y-40 lg:pb-48">
        {COLLECTIONS.map((collection, i) => {
          const count = PRODUCTS.filter((p) => p.collection === collection.slug).length;
          const flip = i % 2 === 1;
          return (
            <section
              key={collection.slug}
              aria-labelledby={collection.slug}
              className="grid items-end gap-8 lg:grid-cols-12 lg:gap-6"
            >
              <Link
                href={`/collections/${collection.slug}`}
                tabIndex={-1}
                aria-hidden
                className={cn("group block lg:col-span-7", flip && "lg:order-2")}
              >
                <RevealImage className="aspect-[4/5] sm:aspect-[5/4]">
                  <Photo
                    image={collection.cover}
                    sizes="(min-width: 1024px) 57vw, 100vw"
                    priority={i === 0}
                    className="transition-transform duration-[1400ms] ease-atelier group-hover:scale-[1.03]"
                  />
                </RevealImage>
              </Link>
              <Reveal className={cn("lg:col-span-5", flip ? "lg:pr-10" : "lg:pl-10")}>
                <p className="text-umber">{collection.season}</p>
                <h2 id={collection.slug} className="display mt-3 text-5xl lg:text-7xl">
                  {collection.name}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-umber">
                  {collection.story[0]}
                </p>
                <Link href={`/collections/${collection.slug}`} className="link-line mt-7 inline-block">
                  View {pluralize(count, "piece")}
                </Link>
              </Reveal>
            </section>
          );
        })}
      </div>
    </>
  );
}
