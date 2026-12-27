"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { EASE } from "@/components/motion/tokens";
import { Photo } from "@/components/ui/photo";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Phones swipe through a snap carousel. Larger screens crossfade from thumbnails. */
export function ProductGallery({ images, name }: { images: ImageAsset[]; name: string }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  const select = (index: number) => {
    setActive(index);
    const el = track.current;
    el?.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section aria-label={`${name} photographs`} className="lg:pl-14">
      <div className="lg:hidden">
        <ul
          ref={track}
          onScroll={(e) => {
            const el = e.currentTarget;
            setActive(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {images.map((image, i) => (
            <li key={image.src} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-sand">
              <Photo image={image} sizes="100vw" priority={i === 0} />
            </li>
          ))}
        </ul>
        <Thumbnails {...{ images, active, select }} className="gutter mt-3 flex gap-2" />
      </div>

      <div className="hidden grid-cols-[5.5rem_1fr] gap-4 pt-8 lg:grid">
        <Thumbnails {...{ images, active, select }} className="flex flex-col gap-3" />
        <div className="relative aspect-[4/5] max-h-[calc(100vh-8rem)] w-full overflow-hidden bg-sand">
          <AnimatePresence initial={false}>
            <m.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <Photo image={images[active]} sizes="55vw" quality={85} priority={active === 0} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Thumbnails({
  images,
  active,
  select,
  className,
}: {
  images: ImageAsset[];
  active: number;
  select: (index: number) => void;
  className: string;
}) {
  return (
    <ul className={className}>
      {images.map((image, i) => (
        <li key={image.src}>
          <button
            type="button"
            aria-label={`Show photograph ${i + 1} of ${images.length}`}
            aria-current={active === i}
            onClick={() => select(i)}
            className={cn(
              "relative block aspect-[4/5] w-16 overflow-hidden bg-sand transition-opacity duration-500 after:absolute after:inset-0 after:border after:transition-colors after:duration-500 lg:w-22",
              active === i ? "after:border-ink" : "opacity-65 after:border-transparent hover:opacity-100",
            )}
          >
            <Photo image={image} sizes="88px" decorative />
          </button>
        </li>
      ))}
    </ul>
  );
}
