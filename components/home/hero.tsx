"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";

/** Entrance is CSS-driven, so the campaign plays on first paint rather than after hydration. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative h-svh min-h-150 overflow-hidden bg-coal text-paper"
    >
      <m.div data-parallax className="absolute inset-0" style={{ y }}>
        <div className="settle-in absolute inset-0">
          <div className="absolute inset-0 hidden md:block">
            <Photo image={SITE_IMAGES.hero} sizes="100vw" quality={85} priority />
          </div>
          <div className="absolute inset-0 md:hidden">
            <Photo image={SITE_IMAGES.heroMobile} sizes="100vw" quality={85} priority />
          </div>
        </div>
      </m.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_23_20/0.78),rgb(26_23_20/0.35)_38%,transparent_66%),linear-gradient(to_bottom,rgb(26_23_20/0.36),transparent_22%)]"
      />

      <div className="gutter absolute inset-x-0 bottom-0 pb-9 md:pb-12">
        <h1
          id="hero-title"
          className="display text-[clamp(4.25rem,14.2vw,15rem)] leading-[0.84] tracking-[-0.04em]"
        >
          <span className="block overflow-hidden pt-[0.08em] pb-[0.06em]">
            <span className="rise-in block [animation-delay:150ms]">The Quiet</span>
          </span>
          <span className="-mt-[0.04em] block overflow-hidden pt-[0.04em] pb-[0.12em] md:pl-[1.55em]">
            <span className="rise-in block italic [animation-delay:280ms]">Season</span>
          </span>
        </h1>
        <div className="fade-up mt-5 flex flex-col gap-7 [animation-delay:750ms] md:mt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-88 text-base leading-relaxed text-paper/90">
            Warm cloth and long lines for the months when evening comes early. Autumn Winter 2026,
            by ATELIER N°8.
          </p>
          <Button asChild variant="light" size="lg" className="self-start md:self-auto">
            <Link href="/collections/the-quiet-season">Explore Collection</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
