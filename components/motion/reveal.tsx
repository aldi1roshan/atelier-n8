"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE } from "./tokens";

const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Fades and lifts content into place the first time it is scrolled to. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}

/**
 * Uncovers an image from its lower edge while it settles from a slight zoom.
 * The outer box is what gets observed, so the clip never hides the trigger.
 */
export function RevealImage({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={cn("relative", className)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      <m.div
        data-clip
        data-reveal
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)" },
        }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        <m.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.12 }, show: { scale: 1 } }}
          transition={{ duration: 1.6, delay, ease: EASE }}
        >
          {children}
        </m.div>
      </m.div>
    </m.div>
  );
}

/** Drifts its content against the scroll. The parent needs a height and clips it. */
export function Parallax({
  children,
  className,
  amount = 7,
}: {
  children: ReactNode;
  className?: string;
  /** Travel in either direction, as a percentage of the frame. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <m.div
        data-parallax
        className="absolute inset-x-0"
        style={{ y, top: `-${amount + 1}%`, bottom: `-${amount + 1}%` }}
      >
        {children}
      </m.div>
    </div>
  );
}
