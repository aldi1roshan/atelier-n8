"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal, RevealImage } from "@/components/motion/reveal";
import { CloseButton, Modal } from "@/components/ui/overlays";
import { Photo } from "@/components/ui/photo";
import { getProductBySlug } from "@/data/products";
import { catalogueStore, liveProductById } from "@/lib/catalogue";
import { GALLERY } from "@/data/site-images";
import { cn, formatIDR } from "@/lib/utils";

const FRAMES = [
  "aspect-[3/4]",
  "aspect-square lg:mt-16",
  "aspect-[4/5]",
  "aspect-[3/4] lg:mt-24",
  "aspect-square lg:mt-6",
  "aspect-[4/5] lg:mt-14",
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const post = open === null ? null : GALLERY[open];

  return (
    <section aria-labelledby="gallery-title" className="py-24 lg:py-36">
      <Reveal className="gutter mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <h2 id="gallery-title" className="display text-5xl sm:text-6xl">
          Seen in the wild
        </h2>
        <p className="max-w-xs text-umber">
          Pictures from the house journal. Open one to find the piece in it.
        </p>
      </Reveal>
      <ul className="grid grid-cols-2 gap-1.5 px-1.5 sm:grid-cols-3 lg:grid-cols-6 lg:items-start lg:gap-3 lg:px-3">
        {GALLERY.map((item, i) => (
          <li key={item.image.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open picture: ${item.image.alt}`}
              className="group block w-full"
            >
              <RevealImage className={cn(FRAMES[i])} delay={(i % 3) * 0.08}>
                <Photo
                  image={item.image}
                  sizes="(min-width: 1024px) 17vw, 50vw"
                  className="transition-[opacity,transform] duration-[1200ms] group-hover:scale-105"
                />
              </RevealImage>
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={!!post}
        onOpenChange={(o) => !o && setOpen(null)}
        title="Journal picture"
        className="max-w-4xl"
      >
        {post && <GalleryPost post={post} />}
      </Modal>
    </section>
  );
}

function GalleryPost({ post }: { post: (typeof GALLERY)[number] }) {
  catalogueStore.use();
  const product = liveProductById(getProductBySlug(post.product)?.id ?? "");
  return (
    <div className="grid sm:grid-cols-[1.2fr_1fr]">
      <CloseButton className="absolute right-2 top-2 z-10 bg-ivory/80 hover:bg-ivory" />
      <div className="relative aspect-[4/5] bg-sand">
        <Photo image={post.image} sizes="(min-width: 640px) 30rem, 100vw" />
      </div>
      <div className="flex flex-col justify-end p-6 sm:p-9">
        <p className="display text-2xl leading-snug sm:text-3xl">{post.caption}</p>
        {product && !product.hidden && (
          <Link
            href={`/products/${product.slug}`}
            className="group mt-8 flex items-center gap-4 border-t pt-6"
          >
            <span className="relative size-18 shrink-0 overflow-hidden bg-sand">
              <Photo image={product.images[0]} sizes="72px" decorative />
            </span>
            <span>
              <span className="link-hover font-medium">{product.name}</span>
              <span className="mt-1 block text-sm text-umber">{formatIDR(product.price)}</span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
