import type { Category, CategorySlug, Collection, CollectionSlug } from "@/lib/types";

const img = (name: string, alt: string, position?: string) => ({
  src: `/images/${name}.jpg`,
  alt,
  position,
});

export const CATEGORIES: Category[] = [
  { slug: "clothing", name: "Clothing", tagline: "Tailoring, knitwear and evening, cut to be worn for a decade.", image: img("category-clothing", "Model with folded arms in a long white coat", "50% 8%") },
  { slug: "bags", name: "Bags", tagline: "Structured and soft leather goods, finished at the bench.", image: img("category-bags", "A hand holding a small ivory bag beside sculptural vases") },
  { slug: "shoes", name: "Shoes", tagline: "Pumps, loafers and boots built on our own lasts.", image: img("category-shoes", "Black heeled mules on a pale stone floor") },
  { slug: "watches", name: "Watches", tagline: "Quiet dials for people who already know the time.", image: img("category-watches", "A white-dial watch on a wrist resting on a wooden bench") },
  { slug: "accessories", name: "Accessories", tagline: "Acetate, cashmere, brass and gold. The last thing you put on.", image: img("category-accessories", "Gold hoops and cuffs in a dark jewellery box") },
  { slug: "fragrance", name: "Fragrance", tagline: "Four scents, composed slowly and worn close.", image: img("category-fragrance", "Amber dropper bottle and glass sphere reflected in a mirror") },
];

export const COLLECTIONS: Collection[] = [
  {
    slug: "the-quiet-season",
    name: "The Quiet Season",
    season: "Autumn Winter 2026",
    tagline: "Warm cloth, long lines and nothing that needs explaining.",
    story: [
      "The Quiet Season began with a single bolt of undyed wool and a question: how little can a coat have and still be a coat? We removed the lining, then the padding, then the visible seams. What was left felt more like shelter than clothing.",
      "The rest followed from there. Bias silk in the colour of sand. Cashmere that holds its shape without holding on. Leather softened until it folds like paper. It is a wardrobe for the months when the light is low and the evenings begin early.",
    ],
    cover: img("collection-quiet", "Two models in stone coats beneath a wide grey sky"),
    detail: img("collection-quiet-detail", "Close portrait of two models in coats and roll-necks"),
  },
  {
    slug: "atelier-noir",
    name: "Atelier Noir",
    season: "Permanent collection",
    tagline: "Black, considered from every angle.",
    story: [
      "There are eleven different blacks in our cloth library, and they disagree with one another. Some are blue in daylight. Some turn brown beside silk. Atelier Noir is what happens when you take those differences seriously.",
      "The collection never goes on sale and never goes away. Each year we revisit one piece, recut it, and retire the version before it. The blazer is in its ninth year. The poplin shirt is in its fifth. Neither looks its age.",
    ],
    cover: img("collection-noir", "A woman in black against raw concrete"),
    detail: img("collection-noir-detail", "Black and white portrait of a model in a black jacket, from behind"),
  },
  {
    slug: "objects-of-habit",
    name: "Objects of Habit",
    season: "All year",
    tagline: "The things you reach for without thinking.",
    story: [
      "A tote by the door. The same watch every morning. A scent you no longer notice, but everyone else does. Objects of Habit gathers the pieces that earn their place by being used.",
      "We choose materials that improve with handling: vegetable-tanned leather, unlacquered brass, glass bottles made to be refilled. Nothing here is precious. All of it is meant to be kept.",
    ],
    cover: img("collection-objects", "A leather bag on a wooden chair beside a plant"),
    detail: img("collection-objects-detail", "Amber bottle, glass sphere and dried grass on a mirror"),
  },
];

export const getCategory = (slug: string | null | undefined) =>
  CATEGORIES.find((c) => c.slug === (slug as CategorySlug));
export const getCollection = (slug: string | null | undefined) =>
  COLLECTIONS.find((c) => c.slug === (slug as CollectionSlug));

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "popular";
export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];
