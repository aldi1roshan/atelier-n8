import type { Metadata } from "next";
import Link from "next/link";
import { ImageHero } from "@/components/layout/image-hero";
import { Parallax, Reveal, RevealImage } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SITE_IMAGES } from "@/data/site-images";

export const metadata: Metadata = {
  title: "About Us",
  description: "How ATELIER N°8 works: eight people, one table, and clothes made to be kept.",
};

const TABLE = [
  ["The drafter", "Draws the pattern by hand at full scale, then again until it stops changing."],
  ["The cloth buyer", "Knows which mill, which loom and, often, which week a cloth was woven."],
  ["The cutter", "Has one chance. Works standing, in the morning, with the north light."],
  ["The baster", "Joins everything loosely in white thread so it can all be taken apart."],
  ["The fitter", "Watches how the piece moves, and marks what the mirror doesn’t show."],
  ["The sewer", "Closes the seams for good, at eleven stitches to the inch."],
  ["The presser", "Shapes with steam what cannot be shaped with scissors."],
  ["The finisher", "Sews the last button, checks every other seat’s work and signs the label."],
];

const PROMISES = [
  ["Fewer pieces", "Around thirty designs at a time. When something new arrives, something else has earned its rest."],
  ["Named materials", "Every product page lists what a piece is made from and how to look after it."],
  ["Repairs, always", "Knitwear ships with matching yarn. Shoes can be resoled. Bottles can be refilled."],
];

export default function AboutPage() {
  return (
    <>
      <ImageHero
        image={SITE_IMAGES.about}
        title="The house"
        text="Eight people around one long table, making clothes that are meant to be kept."
      />

      <section className="gutter grid gap-10 py-24 lg:grid-cols-12 lg:gap-6 lg:py-40">
        <Reveal className="lg:col-span-8">
          <h2 className="display text-[clamp(2.5rem,5.2vw,6rem)]">
            It started behind a door with a number and no name.
          </h2>
        </Reveal>
        <Reveal
          className="max-w-[60ch] space-y-5 text-base leading-relaxed text-umber lg:col-span-5 lg:col-start-8 lg:mt-14"
          delay={0.1}
        >
          <p>
            Number eight was a tailor’s workroom, four floors up, with a north-facing window and a
            table that had been built inside the room because it would never have fitted through the
            door. Clients who found it tended to come back. They told their friends to ring at eight,
            and the name stayed.
          </p>
          <p>
            Today the house makes clothing, leather goods, watches, accessories and fragrance. The
            range is wider, but the habit is the same: start with the material, take away what isn’t
            needed, and stop while it still looks easy.
          </p>
        </Reveal>
      </section>

      <Parallax className="relative h-[75svh] min-h-110 bg-sand">
        <Photo image={SITE_IMAGES.aboutHands} sizes="100vw" quality={85} />
      </Parallax>

      <section aria-labelledby="table-title" className="gutter py-24 lg:py-36">
        <Reveal>
          <h2 id="table-title" className="display max-w-3xl text-5xl sm:text-6xl">
            Eight seats at the table
          </h2>
          <p className="mt-5 max-w-lg text-base text-umber">
            Each piece passes through every pair of hands, in this order.
          </p>
        </Reveal>
        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-16">
          {TABLE.map(([role, text], i) => (
            <li key={role}>
              <Reveal delay={(i % 4) * 0.07}>
                <span aria-hidden className="font-serif text-6xl italic leading-none text-taupe">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{role}</h3>
                <p className="mt-2 max-w-[32ch] text-umber">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="promise-title" className="bg-ink text-ivory">
        <div className="gutter grid gap-14 py-24 lg:grid-cols-2 lg:gap-24 lg:py-36">
          <RevealImage className="aspect-[4/5] max-h-[80vh] w-full">
            <Photo image={SITE_IMAGES.aboutRoom} sizes="(min-width: 1024px) 45vw, 100vw" />
          </RevealImage>
          <div className="self-center">
            <h2 id="promise-title" className="display text-5xl sm:text-6xl">
              What we hold to
            </h2>
            <dl className="mt-12 space-y-8">
              {PROMISES.map(([title, text]) => (
                <div key={title} className="border-t border-ivory/20 pt-6">
                  <dt className="font-serif text-2xl">{title}</dt>
                  <dd className="mt-2 max-w-md text-beige">{text}</dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="light" size="lg" className="mt-12">
              <Link href="/collections">See our collections</Link>
            </Button>
          </div>
        </div>
      </section>

      <p className="gutter py-10 text-sm text-umber">
        ATELIER N°8, its history and its people are fictional. The site was designed and built by
        SHANCORE as a portfolio project.
      </p>
    </>
  );
}
