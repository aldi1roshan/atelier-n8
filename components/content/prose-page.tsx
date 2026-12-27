import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";

export interface ProseSection {
  title: string;
  body: ReactNode;
}

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Policy layout: a sticky index beside a single readable column. */
export function ProsePage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: ProseSection[];
}) {
  return (
    <>
      <PageHeader title={title}>
        <p>{intro}</p>
      </PageHeader>
      <div className="gutter grid gap-12 pb-32 pt-6 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-32 space-y-2.5">
            {sections.map((s) => (
              <li key={s.title}>
                <a href={`#${anchor(s.title)}`} className="link-hover text-umber hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-14">
          {sections.map((s) => (
            <section key={s.title} id={anchor(s.title)}>
              <h2 className="font-serif text-2xl sm:text-3xl">{s.title}</h2>
              <div className="mt-4 max-w-[66ch] space-y-4 text-base leading-relaxed text-umber [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
