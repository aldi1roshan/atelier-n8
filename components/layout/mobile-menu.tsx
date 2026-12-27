"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { Drawer } from "@/components/ui/overlays";
import { Photo } from "@/components/ui/photo";
import { CATEGORIES } from "@/data/catalog";
import { closePanel, openPanel, useUI } from "@/lib/ui-store";

const SECONDARY = [
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/best-sellers", label: "Best Sellers" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "The House" },
  { href: "/account", label: "Demo Account" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQ" },
];

export function MobileMenu() {
  const { panel } = useUI();
  return (
    <Drawer
      side="left"
      title="Menu"
      open={panel === "menu"}
      onOpenChange={(open) => !open && closePanel()}
    >
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain">
        <ul className="px-6 pt-4">
          {CATEGORIES.map((category, i) => (
            <m.li
              key={category.slug}
              className="border-b"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.14 + i * 0.05 }}
            >
              <Link
                href={`/shop?category=${category.slug}`}
                onClick={closePanel}
                className="flex items-center justify-between py-3"
              >
                <span className="display text-3xl">{category.name}</span>
                <span className="relative size-14 overflow-hidden bg-sand">
                  <Photo image={category.image} sizes="56px" decorative />
                </span>
              </Link>
            </m.li>
          ))}
        </ul>
        <m.ul
          className="grid grid-cols-2 gap-x-6 px-6 py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          <li className="col-span-2">
            <button
              type="button"
              className="flex min-h-11 items-center"
              onClick={() => openPanel("search")}
            >
              Search
            </button>
          </li>
          {SECONDARY.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={closePanel} className="flex min-h-11 items-center">
                {link.label}
              </Link>
            </li>
          ))}
        </m.ul>
      </nav>
    </Drawer>
  );
}
