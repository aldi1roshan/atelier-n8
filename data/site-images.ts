import type { ImageAsset } from "@/lib/types";

const image = (name: string, alt: string, position?: string): ImageAsset => ({
  src: `/images/${name}.jpg`,
  alt,
  position,
});

/** Campaign and editorial photography used outside the product catalogue. */
export const SITE_IMAGES = {
  hero: image("hero", "Two models in long duster coats crossing open dunes in the wind", "60% 40%"),
  heroMobile: image("hero-mobile", "Two models in long duster coats beneath a wide grey sky", "50% 100%"),
  storyMain: image("story-main", "A model in a long white wool coat, standing against white"),
  storyDetail: image("story-detail", "Tailoring shears and paper pattern pieces on dark cloth"),
  lifestyle: image("lifestyle", "A model in profile, half in shadow, against a warm gold backdrop", "70% 50%"),
  about: image("about", "A pattern laid out across a cutting table"),
  aboutHands: image("about-hands", "Hands cutting raw cotton with tailoring shears"),
  aboutRoom: image("about-room", "A maker adjusting a jacket on a stand in a bright studio"),
  contact: image("contact", "A sunlit showroom with rails of clothing and a wooden floor"),
  account: image("account", "A model in a ribbed taupe knit against a warm gold backdrop"),
};

/** The Instagram-inspired journal grid. Each picture points at the piece it shows. */
export const GALLERY: { image: ImageAsset; caption: string; product: string }[] = [
  { image: image("gallery-1", "A model glancing over the shoulder of a brushed knit"), caption: "Morning light, second coffee, no meetings.", product: "loire-cashmere-knit" },
  { image: image("gallery-2", "A woman fastening a cognac leather briefcase"), caption: "One lock, two straps, everything in its place.", product: "cartable-briefcase" },
  { image: image("gallery-3", "Black and white portrait of a model in a black jacket"), caption: "Black on black on a grey afternoon.", product: "rive-tailored-blazer" },
  { image: image("gallery-4", "A woman in black leaning in the corner of a concrete wall"), caption: "Evening, slightly early.", product: "palais-evening-column" },
  { image: image("gallery-5", "Two duster coats side by side, cropped at the waist"), caption: "Borrowed from the studio. Not returned.", product: "dune-duster-coat" },
  { image: image("gallery-6", "A woman in dark cat-eye sunglasses and a black blazer"), caption: "The last thing on, the first thing noticed.", product: "ombre-acetate-sunglasses" },
];
