import Link from "next/link";
import { FOOTER_COLUMNS, LEGAL_LINKS } from "@/data/navigation";
import { Wordmark } from "@/components/ui/wordmark";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-ivory">
      <div className="gutter pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
          <div>
            <p className="display max-w-md text-3xl sm:text-4xl">
              Made slowly, worn often, kept for good.
            </p>
            <p className="mt-6 max-w-sm text-beige/80">
              Clothing, leather goods, watches and fragrance from a small table of eight.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm text-beige/60">{column.title}</h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block py-1.5">
                        <span className="link-hover">{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex justify-center lg:mt-28" aria-hidden>
          <Wordmark className="text-[11.6vw] text-beige" />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-ivory/15 py-7 text-sm text-beige/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ATELIER N°8. A concept store by SHANCORE; orders are not fulfilled.</p>
          <ul className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-hover">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
