import type { ReactNode } from "react";

/** The opening of every page that doesn't start on a full-bleed image. */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="gutter pb-10 pt-32 lg:pb-14 lg:pt-44">
      <h1 className="display overflow-hidden pb-[0.12em] text-[clamp(3rem,7vw,7rem)]">
        <span className="rise-in block">{title}</span>
      </h1>
      {children && (
        <div className="fade-up mt-4 max-w-xl text-base text-umber [animation-delay:200ms]">
          {children}
        </div>
      )}
    </div>
  );
}
