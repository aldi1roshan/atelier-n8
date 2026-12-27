import type { ImageAsset } from "@/lib/types";

/** Alt text for each product photograph, in order. The first one is the card image. */
const ALT: Record<string, string[]> = {
  "dune-duster-coat": [
    "Model seated on a dune in an open stone duster coat over white trousers",
    "The duster coat worn full length, walking across sand",
    "The back of the duster coat, falling to the ankle",
  ],
  "marais-wool-overcoat": [
    "Pale oat wool coat draped around the shoulders against a warm backdrop",
    "The front of the wool coat, showing its lapel and straight body",
  ],
  "rive-tailored-blazer": [
    "Model in a black single-breasted blazer with a long lapel",
    "The blazer in profile, worn oversized",
    "Full-length profile of the black blazer",
  ],
  "seine-silk-slip-dress": [
    "Ivory silk slip dress with fine straps on a pale background",
    "The slip dress gathered at the hip, showing the weight of the silk",
  ],
  "opera-poplin-shirt": [
    "Model fastening the cuff of an oversized white poplin shirt",
    "The white shirt from behind, billowing through the back",
  ],
  "loire-cashmere-knit": [
    "Sand mock-neck cashmere sweater in profile",
    "Arms raised in the sweater, showing the long sleeve and brushed surface",
    "Close view of the ribbed hem and cuff",
  ],
  "vendome-wide-leg-trouser": [
    "Model in high-waisted ivory trousers, a black belt and a white shirt",
    "The trouser waistband, pleats and belt loops",
  ],
  "montaigne-trench": [
    "Sand double-breasted trench worn open",
    "The back of the trench with storm flap and belted waist",
    "The trench belted, against a weathered plaster wall",
  ],
  "palais-evening-column": [
    "Black floor-length column dress against soft circular light",
    "The high neck and long sleeves of the column dress",
  ],
  "huit-top-handle-bag": [
    "A hand holding a small ivory top-handle bag",
    "The front flap and covered stud of the ivory bag",
  ],
  "sac-promenade-tote": [
    "Slouched black leather tote with a patent strap",
    "The clip and grain of the black tote",
    "The steel ring and patent strap up close",
  ],
  "faubourg-satchel": [
    "Cocoa leather satchel held against a black coat",
    "The satchel with its flap lifted, showing two box pockets",
  ],
  "carnet-crossbody": [
    "Cognac grained leather crossbody with a zipped front pocket",
    "The buckle and grain of the crossbody strap",
  ],
  "cartable-briefcase": [
    "Cognac leather briefcase with twin straps and a brass lock",
    "The briefcase in black on a white windowsill",
    "The cognac briefcase carried open in both hands",
  ],
  "colonne-leather-pump": [
    "A pair of black pointed leather pumps",
    "The slender heel and low-cut side of the pump",
  ],
  "cloitre-penny-loafer": [
    "Cognac leather penny loafers on a dark ground",
    "The hand-sewn apron and strap of the loafer",
  ],
  "pave-lace-up-boot": [
    "A pair of dark brown lace-up boots",
    "The stitched toe cap and waxed leather of the boot",
  ],
  "cour-slip-on": [
    "Stone woven slip-on shoes with white soles",
    "The open weave of the slip-on upper",
  ],
  "sable-heeled-mule": [
    "Black padded mules on a pale stone floor",
    "The square toe and hourglass heel of the mule",
  ],
  "meridien-38": [
    "Watch with a plain white dial, rose-gold case and brown strap",
    "The watch worn on the wrist",
  ],
  "orbite-36": [
    "Watch with a black orbit-engraved dial and ivory strap on a wrist",
    "The painted planets and gold hands of the dial",
  ],
  "minuit-sub-dial": [
    "Black sunray watch with rose-gold numerals on a wrist",
    "The two recessed sub-dials up close",
  ],
  "ombre-acetate-sunglasses": [
    "Black angular acetate sunglasses on a sand background",
    "The sculpted corner and dark lens of the frame",
  ],
  "brume-cashmere-wrap": [
    "Stone knitted wrap worn over a white shirt",
    "The open lace stitch of the wrap",
  ],
  "ligne-leather-belt": [
    "Cognac leather belt with a brass buckle, held in two hands",
    "The rounded brass buckle and leather keeper",
  ],
  "anneau-gold-earrings": [
    "Two polished gold hoop earrings on ivory cloth",
    "The hinged closure and curve of a gold hoop",
  ],
  "eau-de-minuit": [
    "Black stoppered fragrance bottle beside a smoked glass sphere",
    "The black bottle lying among dried grasses",
  ],
  "fleur-de-coton": [
    "Clear fragrance bottle with a blush cap on a stone block",
    "The pale gold fragrance through clear glass",
  ],
  "santal-n8": [
    "Amber glass bottle in dappled sunlight",
    "The shoulder and lip of the amber bottle",
  ],
  "ambre-du-soir": [
    "Deep amber glass bottle in low evening light",
    "Light burning through the amber glass",
  ],
};

/** Files live at /public/images/products/<slug>-<n>.jpg. */
export const PRODUCT_IMAGES: Record<string, ImageAsset[]> = Object.fromEntries(
  Object.entries(ALT).map(([slug, alts]) => [
    slug,
    alts.map((alt, i) => ({ src: `/images/products/${slug}-${i + 1}.jpg`, alt })),
  ]),
);
