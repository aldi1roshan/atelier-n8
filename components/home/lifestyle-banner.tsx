import Link from "next/link";
import { Parallax, Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";

export function LifestyleBanner() {
  return (
    <section
      aria-labelledby="lifestyle-title"
      className="relative flex min-h-[85svh] items-center overflow-hidden bg-coal text-paper"
    >
      <Parallax className="absolute inset-0" amount={8}>
        <Photo image={SITE_IMAGES.lifestyle} sizes="100vw" quality={85} />
      </Parallax>
      <div
        aria-hidden
        className="absolute inset-0 bg-coal/50 md:bg-transparent md:bg-[linear-gradient(to_right,rgb(26_23_20/0.6),rgb(26_23_20/0.12)_70%)]"
      />
      <div className="gutter relative w-full py-24">
        <Reveal className="max-w-xl">
          <h2 id="lifestyle-title" className="display text-[clamp(3rem,6.5vw,7rem)]">
            The hour before you leave
          </h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-paper/90">
            Objects of Habit: a watch, a scent and a good bag by the door. Small rituals, made
            properly.
          </p>
          <Button asChild variant="light" size="lg" className="mt-9">
            <Link href="/collections/objects-of-habit">Shop Objects of Habit</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
