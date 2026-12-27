"use client";

import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PRIMARY_LINKS } from "@/data/navigation";
import { cartStore } from "@/lib/stores";
import { closePanel, closeQuickView, openPanel } from "@/lib/ui-store";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/ui/wordmark";
import { MegaMenu } from "./mega-menu";
import { MobileMenu } from "./mobile-menu";

/** Pages that open on a full-bleed image, which the header sits on top of. */
const overlaysHero = (path: string) =>
  path === "/" || path === "/about" || path.startsWith("/collections/");

const iconButton =
  "relative grid size-11 place-items-center transition-opacity duration-300 hover:opacity-60 [&_svg]:size-5 [&_svg]:stroke-[1.25]";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { lines } = cartStore.use();
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  // The menu remembers the page it was opened on, so navigating closes it.
  const menuOpen = menuPath === pathname;
  const clear = overlaysHero(pathname) && !scrolled && !menuOpen;

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    closePanel();
    closeQuickView();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setMenuPath(pathname);
  };
  const closeMenuSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuPath(null), 180);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ease-atelier",
          clear
            ? "bg-transparent text-paper"
            : "bg-ivory text-ink shadow-[0_1px_0_var(--color-line)]",
        )}
        onPointerLeave={(e) => e.pointerType === "mouse" && closeMenuSoon()}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget) && e.relatedTarget) setMenuPath(null);
        }}
      >
        <div
          className={cn(
            "gutter grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ease-atelier",
            clear ? "h-18 lg:h-24" : "h-16 lg:h-18",
          )}
        >
          <nav aria-label="Main" className="hidden items-center gap-8 text-sm lg:flex">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mega-menu"
              className="link-hover"
              onPointerEnter={(e) => e.pointerType === "mouse" && openMenu()}
              onClick={(e) => {
                // A mouse has already opened it by hovering; keyboard and touch toggle.
                if (e.detail === 0 || !menuOpen) setMenuPath(menuOpen ? null : pathname);
              }}
            >
              Shop
            </button>
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="link-hover"
                onPointerEnter={(e) => e.pointerType === "mouse" && closeMenuSoon()}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="-ml-3 flex lg:hidden">
            <button
              type="button"
              aria-label="Open menu"
              className={iconButton}
              onClick={() => openPanel("menu")}
            >
              <Menu />
            </button>
            <button
              type="button"
              aria-label="Search"
              className={cn(iconButton, "hidden xs:grid")}
              onClick={() => openPanel("search")}
            >
              <Search />
            </button>
          </div>

          <Link href="/" aria-label="ATELIER N°8, home" className="py-3">
            <Wordmark
              className={cn(
                "text-[1.0625rem] transition-[font-size] duration-500 ease-atelier",
                clear ? "lg:text-[1.75rem]" : "lg:text-[1.375rem]",
              )}
            />
          </Link>

          <div className="-mr-3 flex items-center justify-end">
            <button
              type="button"
              aria-label="Search"
              className={cn(iconButton, "xs:hidden lg:grid")}
              onClick={() => openPanel("search")}
            >
              <Search />
            </button>
            <Link href="/account" aria-label="Account" className={cn(iconButton, "hidden xs:grid")}>
              <User />
            </Link>
            <button
              type="button"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              className={iconButton}
              onClick={() => openPanel("cart")}
            >
              <ShoppingBag />
              <AnimatePresence mode="popLayout" initial={false}>
                {count > 0 && (
                  <m.span
                    key={count}
                    aria-hidden
                    className={cn(
                      "absolute right-0.5 top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 text-[0.625rem] font-semibold tabular-nums transition-colors duration-500",
                      clear ? "bg-paper text-ink" : "bg-ink text-ivory",
                    )}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {count}
                  </m.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <MegaMenu onPointerEnter={openMenu} onNavigate={() => setMenuPath(null)} />
          )}
        </AnimatePresence>
      </header>
      <MobileMenu />
    </>
  );
}
