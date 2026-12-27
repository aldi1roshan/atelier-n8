import { Parallax } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import type { ImageAsset } from "@/lib/types";

/** A shorter relative of the campaign hero, for collection and house pages. */
export function ImageHero({ image, title, text }: { image: ImageAsset; title: string; text: string }) {
  return (
    <section className="relative flex h-[88svh] min-h-130 items-end overflow-hidden bg-coal text-paper">
      <Parallax className="absolute inset-0" amount={6}>
        <Photo image={image} sizes="100vw" quality={85} priority />
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_23_20/0.68),transparent_60%),linear-gradient(to_bottom,rgb(26_23_20/0.4),transparent_25%)]"
      />
      <div className="gutter relative w-full pb-12 lg:pb-16">
        <h1 className="display overflow-hidden pb-[0.12em] text-[clamp(3.25rem,10vw,11rem)] tracking-[-0.035em]">
          <span className="rise-in block [animation-delay:120ms]">{title}</span>
        </h1>
        <p className="fade-up mt-3 max-w-md text-base leading-relaxed text-paper/90 [animation-delay:500ms]">
          {text}
        </p>
      </div>
    </section>
  );
}
