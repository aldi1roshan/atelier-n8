"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import { Reveal, RevealImage } from "@/components/motion/reveal";
import { EASE } from "@/components/motion/tokens";
import { Photo } from "@/components/ui/photo";
import { COLLECTIONS } from "@/data/catalog";
import { cn } from "@/lib/utils";

/** Desktop: an index of titles that drives one large image. Touch: a stack of covers. */
export function FeaturedCollections() {
  const [active, setActive] = useState(0);
  const current = COLLECTIONS[active];

  return (
    <section aria-labelledby="collections-title" className="bg-paper">
      <h2 id="collections-title" className="sr-only">
        Featured collections
      </h2>

      <div className="hidden min-h-[min(100vh,60rem)] grid-cols-[1fr_1.05fr] lg:grid">
        <div className="gutter flex flex-col justify-between py-24">
          <ul>
            {COLLECTIONS.map((collection, i) => (
              <li key={collection.slug}>
                <Reveal delay={i * 0.08}>
                  <Link
                    href={`/collections/${collection.slug}`}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      "display block py-3 text-[clamp(3rem,5vw,6rem)] transition-colors duration-500",
                      active === i ? "text-ink" : "text-taupe/60",
                    )}
                  >
                    {collection.name}
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="relative h-32">
            <AnimatePresence initial={false} mode="wait">
              <m.div
                key={current.slug}
                className="max-w-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-umber">{current.season}</p>
                <p className="mt-2 text-lg leading-relaxed">{current.tagline}</p>
                <Link href={`/collections/${current.slug}`} className="link-line mt-4 inline-block">
                  View the collection
                </Link>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="relative overflow-hidden bg-sand">
          <AnimatePresence initial={false}>
            <m.div
              key={current.slug}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.95, ease: EASE }}
            >
              <Photo image={current.cover} sizes="52vw" quality={85} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      <ul className="gutter space-y-14 py-20 lg:hidden">
        {COLLECTIONS.map((collection, i) => (
          <li key={collection.slug} className={cn(i === 1 && "pl-[14%]", i === 2 && "pr-[14%]")}>
            <Link href={`/collections/${collection.slug}`} className="block">
              <RevealImage className="aspect-[4/5]">
                <Photo image={collection.cover} sizes="100vw" />
              </RevealImage>
              <p className="display mt-5 text-4xl">{collection.name}</p>
              <p className="mt-2 text-umber">{collection.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
