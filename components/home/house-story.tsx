import Link from "next/link";
import { Parallax, Reveal, RevealImage } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";

export function HouseStory() {
  return (
    <section aria-labelledby="story-title" className="overflow-hidden bg-ink text-ivory">
      <div className="gutter grid gap-y-14 py-24 lg:grid-cols-12 lg:gap-x-6 lg:py-40">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="story-title" className="display text-[clamp(2.75rem,6.2vw,7rem)]">
              Eight pairs of hands, <em>one coat.</em>
            </h2>
          </Reveal>
          <div className="mt-12 lg:mt-24 lg:grid lg:grid-cols-7 lg:gap-6">
            <RevealImage className="aspect-[4/5] w-3/5 lg:col-span-3 lg:w-full">
              <Photo image={SITE_IMAGES.storyDetail} sizes="(min-width: 1024px) 24vw, 60vw" />
            </RevealImage>
            <Reveal className="mt-10 lg:col-span-4 lg:mt-0 lg:self-end lg:pl-6" delay={0.1}>
              <div className="max-w-md space-y-5 text-beige">
                <p>
                  The house takes its name from a door. Number eight was a tailor’s workroom on a
                  narrow street, with north light and a table long enough for eight people to work
                  side by side.
                </p>
                <p>
                  We still make things that way. One person drafts, one cuts, one bastes, and so on
                  around the table until the eighth signs the label.
                </p>
              </div>
              <Link href="/about" className="link-line mt-8 inline-block">
                Read about the house
              </Link>
            </Reveal>
          </div>
        </div>
        <Parallax className="relative aspect-[3/4] lg:col-span-5 lg:aspect-auto lg:min-h-180" amount={6}>
          <Photo image={SITE_IMAGES.storyMain} sizes="(min-width: 1024px) 42vw, 100vw" quality={85} />
        </Parallax>
      </div>
    </section>
  );
}
