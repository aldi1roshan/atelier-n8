import Link from "next/link";
import { Reveal, RevealImage } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { CATEGORIES } from "@/data/catalog";
import { cn } from "@/lib/utils";

/* A twelve-column hang: two uneven rows, so no two neighbours share a width. */
const LAYOUT = [
  { span: "col-span-2 lg:col-span-5", aspect: "aspect-[4/5] lg:aspect-auto lg:h-[44vw] lg:max-h-190" },
  { span: "lg:col-span-4", aspect: "aspect-[3/4] lg:aspect-auto lg:h-[44vw] lg:max-h-190" },
  { span: "lg:col-span-3", aspect: "aspect-[3/4] lg:aspect-auto lg:h-[44vw] lg:max-h-190" },
  { span: "lg:col-span-3", aspect: "aspect-[3/4] lg:aspect-auto lg:h-[32vw] lg:max-h-140" },
  { span: "lg:col-span-4", aspect: "aspect-[3/4] lg:aspect-auto lg:h-[32vw] lg:max-h-140" },
  { span: "col-span-2 lg:col-span-5", aspect: "aspect-[5/4] lg:aspect-auto lg:h-[32vw] lg:max-h-140" },
];

export function CategoryMosaic() {
  return (
    <section aria-labelledby="category-title" className="gutter py-24 lg:py-36">
      <Reveal>
        <h2 id="category-title" className="display mb-12 max-w-3xl text-5xl sm:text-6xl lg:mb-16">
          Shop by category
        </h2>
      </Reveal>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
        {CATEGORIES.map((category, i) => (
          <li key={category.slug} className={LAYOUT[i].span}>
            <Link href={`/shop?category=${category.slug}`} className="group block">
              <RevealImage className={LAYOUT[i].aspect} delay={(i % 3) * 0.1}>
                <Photo
                  image={category.image}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="transition-[opacity,transform] duration-[1400ms] group-hover:scale-[1.04]"
                />
              </RevealImage>
              <span className="mt-4 block">
                <span className="display text-2xl sm:text-3xl">{category.name}</span>
                <span
                  className={cn(
                    "mt-1.5 max-w-xs text-sm text-umber",
                    LAYOUT[i].span.startsWith("col-span-2") ? "block" : "hidden sm:block",
                  )}
                >
                  {category.tagline}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
