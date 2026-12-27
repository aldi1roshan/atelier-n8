"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import { EASE } from "@/components/motion/tokens";
import { Photo } from "@/components/ui/photo";
import { CATEGORIES } from "@/data/catalog";
import { DISCOVER_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MegaMenuProps {
  onPointerEnter: () => void;
  onNavigate: () => void;
}

export function MegaMenu({ onPointerEnter, onNavigate }: MegaMenuProps) {
  const [active, setActive] = useState(CATEGORIES[0]);

  return (
    <m.div
      id="mega-menu"
      className="absolute inset-x-0 top-full hidden overflow-hidden border-b bg-ivory text-ink lg:block"
      onPointerEnter={onPointerEnter}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.4, ease: EASE } }}
      transition={{ duration: 0.65, ease: EASE }}
    >
      <m.div
        className="gutter grid grid-cols-[1.1fr_0.8fr_1.6fr] gap-12 py-12"
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        exit={{ y: -20 }}
      >
        <ul onPointerLeave={() => setActive(CATEGORIES[0])}>
          {CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/shop?category=${category.slug}`}
                onClick={onNavigate}
                onPointerEnter={() => setActive(category)}
                onFocus={() => setActive(category)}
                className={cn(
                  "display block py-2 text-[2.125rem] leading-tight transition-[color,transform] duration-500 ease-atelier",
                  active.slug === category.slug ? "translate-x-3 text-ink" : "text-taupe",
                )}
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-3.5 pt-4">
          {DISCOVER_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onNavigate} className="link-hover">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={`/shop?category=${active.slug}`}
          onClick={onNavigate}
          tabIndex={-1}
          className="relative block h-full min-h-85 overflow-hidden bg-sand"
        >
          <AnimatePresence initial={false}>
            <m.div
              key={active.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <Photo image={active.image} sizes="45vw" decorative />
            </m.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 to-transparent p-6 pt-20 text-paper">
            <p className="max-w-sm">{active.tagline}</p>
          </div>
        </Link>
      </m.div>
    </m.div>
  );
}
