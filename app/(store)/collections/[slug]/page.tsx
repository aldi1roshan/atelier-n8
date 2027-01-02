import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageHero } from "@/components/layout/image-hero";
import { Reveal, RevealImage } from "@/components/motion/reveal";
import { ProductGrid } from "@/components/product/product-grid";
import { Photo } from "@/components/ui/photo";
import { COLLECTIONS, getCollection } from "@/data/catalog";
import { PRODUCTS, byPopularity } from "@/data/products";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => COLLECTIONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  return collection ? { title: collection.name, description: collection.tagline } : {};
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const collection = getCollection((await params).slug);
  if (!collection) notFound();
  const products = PRODUCTS.filter((p) => p.collection === collection.slug).sort(byPopularity);
  const next = COLLECTIONS[(COLLECTIONS.indexOf(collection) + 1) % COLLECTIONS.length];

  return (
    <>
      <ImageHero image={collection.cover} title={collection.name} text={collection.tagline} />

      <section className="gutter grid items-center gap-12 py-24 lg:grid-cols-12 lg:gap-6 lg:py-36">
        <Reveal className="lg:col-span-6">
          <p className="font-serif text-[clamp(1.5rem,2.4vw,2.5rem)] leading-[1.32]">
            {collection.story[0]}
          </p>
          <p className="mt-8 max-w-[58ch] text-base leading-relaxed text-umber">
            {collection.story[1]}
          </p>
        </Reveal>
        <RevealImage className="aspect-[4/5] lg:col-span-4 lg:col-start-9">
          <Photo image={collection.detail} sizes="(min-width: 1024px) 32vw, 100vw" />
        </RevealImage>
      </section>

      <section aria-label={`${collection.name} pieces`} className="gutter pb-28 lg:pb-40">
        <ProductGrid products={products} />
      </section>

      <Link
        href={`/collections/${next.slug}`}
        className="group relative block overflow-hidden bg-coal text-paper"
      >
        <div className="absolute inset-0 opacity-45">
          <Photo
            image={next.cover}
            sizes="100vw"
            className="transition-transform duration-[1600ms] ease-atelier group-hover:scale-[1.03]"
            decorative
          />
        </div>
        <div className="gutter relative py-28 text-center lg:py-44">
          <p>Next collection</p>
          <p className="display mt-3 text-[clamp(3rem,8vw,8rem)]">{next.name}</p>
        </div>
      </Link>
    </>
  );
}
