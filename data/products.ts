import type { CategorySlug, ColorOption, Product } from "@/lib/types";
import { PRODUCT_IMAGES } from "@/data/product-images";

const C = {
  noir: { name: "Noir", hex: "#1c1a19" },
  ivory: { name: "Ivory", hex: "#f1ebdf" },
  white: { name: "Optic White", hex: "#fbfbf9" },
  camel: { name: "Camel", hex: "#b88f63" },
  sand: { name: "Sand", hex: "#d6c4aa" },
  taupe: { name: "Taupe", hex: "#8f7d6c" },
  cocoa: { name: "Cocoa", hex: "#4b362a" },
  cognac: { name: "Cognac", hex: "#a05a2c" },
  oat: { name: "Oat", hex: "#d9d0c5" },
  stone: { name: "Stone", hex: "#b9b1a4" },
  gold: { name: "Gold", hex: "#c6a25f" },
  silver: { name: "Silver", hex: "#c3c4c5" },
} satisfies Record<string, ColorOption>;

const WOMENS = ["XS", "S", "M", "L", "XL"];
const EU_WOMEN = ["36", "37", "38", "39", "40", "41"];
const EU_MEN = ["40", "41", "42", "43", "44"];

type Draft = Omit<Product, "id" | "images">;

const PREFIX: Record<CategorySlug, string> = {
  clothing: "CL",
  bags: "BG",
  shoes: "SH",
  watches: "WT",
  accessories: "AC",
  fragrance: "FR",
};

const DRAFTS: Draft[] = [
  /* ------------------------------------------------------------ Clothing */
  {
    slug: "dune-duster-coat",
    name: "Dune Duster Coat",
    category: "clothing",
    collection: "the-quiet-season",
    price: 11_500_000,
    short: "A sweeping, ankle-length duster made for wind.",
    description:
      "The coat from the campaign. We cut it long and unstructured in a washed cotton that catches the wind and creases like paper, then left the belt off so nothing interrupts the line. It is the piece everyone in the studio borrows.",
    colors: [C.stone, C.noir],
    sizes: WOMENS,
    badges: ["New Arrival", "Limited Edition"],
    featured: true,
    stock: 6,
    popularity: 96,
    releasedAt: "2026-12-10",
    details: ["Ankle length", "Dropped raglan shoulder", "Buttoned cuff tabs", "Deep back vent"],
    specs: [["Material", "Washed cotton and linen"], ["Lining", "Unlined"], ["Fit", "Oversized, size down if between"], ["Care", "Cool wash, hang to dry"]],
  },
  {
    slug: "marais-wool-overcoat",
    name: "Marais Wool Overcoat",
    category: "clothing",
    collection: "the-quiet-season",
    price: 12_800_000,
    short: "A long, unlined coat in double-faced wool.",
    description:
      "The coat the season is built around. Two layers of wool are woven as one and split open by hand at every edge, so there is no lining and no visible stitching, only cloth. The shoulder drops slightly and the hem falls below the knee. Wear it open, over everything.",
    colors: [C.oat, C.camel, C.noir],
    sizes: WOMENS,
    badges: ["New Arrival"],
    featured: true,
    stock: 6,
    popularity: 97,
    releasedAt: "2026-11-24",
    details: ["Hand-finished open seams", "Dropped shoulder, straight body", "Two deep side pockets", "Falls below the knee"],
    specs: [["Material", "90% virgin wool, 10% cashmere"], ["Weight", "620 g/m²"], ["Fit", "Relaxed, take your usual size"], ["Care", "Specialist dry clean"]],
  },
  {
    slug: "rive-tailored-blazer",
    name: "Rive Tailored Blazer",
    category: "clothing",
    collection: "atelier-noir",
    price: 7_450_000,
    short: "A single-breasted blazer with a long, clean lapel.",
    description:
      "Cut from a dry Italian wool that holds a line without padding. The canvas is basted by hand and the lapel is allowed to roll, never pressed flat. Precise enough for the evening, easy enough to push the sleeves up at lunch.",
    colors: [C.noir, C.taupe],
    sizes: WOMENS,
    badges: ["Best Seller"],
    featured: true,
    stock: 14,
    popularity: 95,
    releasedAt: "2026-08-12",
    details: ["Half-canvassed front", "Horn buttons", "Working cuffs", "Bemberg lining"],
    specs: [["Material", "100% virgin wool"], ["Lining", "100% cupro"], ["Fit", "True to size, softly tailored"], ["Care", "Specialist dry clean"]],
  },
  {
    slug: "seine-silk-slip-dress",
    name: "Seine Silk Slip Dress",
    category: "clothing",
    collection: "the-quiet-season",
    price: 6_900_000,
    short: "A bias-cut slip in heavy sandwashed silk.",
    description:
      "Cut on the bias from a single width of silk so it moves half a second after you do. Sandwashing takes the shine down to something closer to candlelight. The straps adjust; nothing else needs to.",
    colors: [C.ivory, C.sand, C.noir],
    sizes: WOMENS,
    badges: ["New Arrival"],
    featured: true,
    stock: 9,
    popularity: 88,
    releasedAt: "2026-12-02",
    details: ["Bias cut", "Fine shoulder straps", "French seams throughout", "Falls above the knee"],
    specs: [["Material", "100% mulberry silk"], ["Weight", "22 momme"], ["Fit", "Skims the body, size up for ease"], ["Care", "Hand wash cold or dry clean"]],
  },
  {
    slug: "opera-poplin-shirt",
    name: "Opéra Poplin Shirt",
    category: "clothing",
    collection: "atelier-noir",
    price: 3_250_000,
    short: "A generous white shirt in crisp cotton poplin.",
    description:
      "Every wardrobe turns on one white shirt. Ours has a slightly taller collar stand, a longer cuff and enough room through the back to billow. Woven from long-staple cotton that softens for years before it wears.",
    colors: [C.white, C.noir],
    sizes: WOMENS,
    badges: ["Best Seller"],
    featured: false,
    stock: 32,
    popularity: 93,
    releasedAt: "2026-05-18",
    details: ["Mother-of-pearl buttons", "Tall collar stand", "Extended double-button cuff", "Curved hem"],
    specs: [["Material", "100% long-staple cotton"], ["Yarn", "120/2 poplin"], ["Fit", "Oversized, size down for a neater line"], ["Care", "Machine wash 30°"]],
  },
  {
    slug: "loire-cashmere-knit",
    name: "Loire Cashmere Knit",
    category: "clothing",
    collection: "the-quiet-season",
    price: 5_600_000,
    short: "A relaxed mock-neck sweater in brushed cashmere.",
    description:
      "Combed cashmere, knitted slowly on a hand-operated frame and brushed until the surface blurs. The rib is deep, the sleeve is long and the neck stands just high enough to do without a scarf. It weighs less than it looks and warms more than it should.",
    colors: [C.sand, C.ivory, C.taupe],
    sizes: WOMENS,
    badges: ["Best Seller"],
    featured: true,
    stock: 11,
    popularity: 91,
    releasedAt: "2026-10-04",
    details: ["Mock neck", "Deep ribbed trims", "Dropped sleeve", "Repair yarn included"],
    specs: [["Material", "100% grade-A cashmere"], ["Gauge", "7 gg, four-ply"], ["Fit", "Relaxed"], ["Care", "Hand wash cold, dry flat"]],
  },
  {
    slug: "vendome-wide-leg-trouser",
    name: "Vendôme Wide-Leg Trouser",
    category: "clothing",
    collection: "the-quiet-season",
    price: 4_350_000,
    short: "High-waisted pleated trousers in ivory cotton.",
    description:
      "Two forward pleats, a high waist and a leg that falls from the hip like a curtain. The hem is left long, so our tailors can set it to the shoe you actually wear.",
    colors: [C.ivory, C.stone, C.noir],
    sizes: WOMENS,
    badges: [],
    featured: false,
    stock: 18,
    popularity: 79,
    releasedAt: "2026-09-09",
    details: ["Double forward pleats", "Belt loops", "Slant pockets", "Unlined"],
    specs: [["Material", "98% cotton twill, 2% elastane"], ["Rise", "High, 31 cm"], ["Fit", "True to size at the waist"], ["Care", "Cool wash, press damp"]],
  },
  {
    slug: "montaigne-trench",
    name: "Montaigne Trench",
    category: "clothing",
    collection: "the-quiet-season",
    price: 9_800_000,
    short: "The classic double-breasted trench, softened.",
    description:
      "Epaulettes, storm flap, belt, cuff straps: we kept every part of the trench that was put there for a reason, then took the stiffness out of the cloth. Tightly woven cotton gabardine turns away a shower and creases beautifully. Knot the belt; never buckle it.",
    colors: [C.sand, C.noir],
    sizes: WOMENS,
    badges: ["New Arrival"],
    featured: true,
    stock: 8,
    popularity: 84,
    releasedAt: "2026-11-10",
    details: ["Water-resistant gabardine", "Double-breasted front", "Storm flap and epaulettes", "Belted waist and cuffs"],
    specs: [["Material", "100% cotton gabardine"], ["Lining", "Half-lined in cupro"], ["Fit", "Relaxed"], ["Care", "Specialist dry clean"]],
  },
  {
    slug: "palais-evening-column",
    name: "Palais Evening Column",
    category: "clothing",
    collection: "atelier-noir",
    price: 11_200_000,
    short: "A long-sleeved column in matte black crêpe.",
    description:
      "A high neck, a long sleeve and a line that follows the body to the knee before it opens at the floor. The crêpe is matte and heavy, so it hangs still when you stop. Made in small numbers each season and numbered inside the neck.",
    colors: [C.noir],
    sizes: ["XS", "S", "M", "L"],
    badges: ["Limited Edition"],
    featured: true,
    stock: 3,
    popularity: 76,
    releasedAt: "2026-10-22",
    details: ["Numbered edition of 80", "High neck, long sleeve", "Concealed back zip", "Floor length"],
    specs: [["Material", "Triacetate crêpe"], ["Lining", "100% silk"], ["Fit", "Close through the body"], ["Care", "Specialist dry clean"]],
  },

  /* ---------------------------------------------------------------- Bags */
  {
    slug: "huit-top-handle-bag",
    name: "Huit Top-Handle Bag",
    category: "bags",
    collection: "the-quiet-season",
    price: 18_500_000,
    short: "Our signature mini, cut from eight panels of calfskin.",
    description:
      "Eight panels, eight hours at the bench. The Huit is saddle-stitched where it carries weight and closes under a small flap with a single covered stud. It holds a phone, cards, keys and very little else, which turns out to be enough.",
    colors: [C.ivory, C.noir, C.cocoa],
    badges: ["Best Seller"],
    featured: true,
    stock: 7,
    popularity: 99,
    releasedAt: "2026-06-01",
    details: ["Rolled twin handles", "Detachable shoulder strap", "Suede-lined interior", "Covered stud closure"],
    specs: [["Material", "Smooth calfskin"], ["Dimensions", "20 × 14 × 8 cm"], ["Strap drop", "52 cm, adjustable"], ["Hardware", "Pale gold"]],
  },
  {
    slug: "sac-promenade-tote",
    name: "Sac Promenade Tote",
    category: "bags",
    collection: "atelier-noir",
    price: 14_200_000,
    short: "A slouched day tote in soft black calfskin.",
    description:
      "A deep, gathered tote with no lining and no frame, so it takes the shape of whatever the day puts in it. A patent strap runs down the front and clips at the mouth. Room for a laptop, a novel and a change of shoes.",
    colors: [C.noir, C.cognac],
    badges: ["Best Seller"],
    featured: true,
    stock: 10,
    popularity: 90,
    releasedAt: "2026-07-15",
    details: ["Unlined, raw-edged interior", "Patent leather strap", "Clip closure", "Fits a 14-inch laptop"],
    specs: [["Material", "Soft full-grain calfskin"], ["Dimensions", "36 × 32 × 16 cm"], ["Handle drop", "24 cm"], ["Hardware", "Polished steel"]],
  },
  {
    slug: "faubourg-satchel",
    name: "Faubourg Satchel",
    category: "bags",
    collection: "the-quiet-season",
    price: 11_900_000,
    short: "A two-pocket satchel with a deep front flap.",
    description:
      "Taken from a postman's bag we found in a market on the Faubourg. Two box pockets sit beneath one generous flap, and the edges are bound and stitched by hand. It was drawn once and corrected only once.",
    colors: [C.cocoa, C.noir],
    badges: ["New Arrival"],
    featured: true,
    stock: 12,
    popularity: 86,
    releasedAt: "2026-11-28",
    details: ["Two front box pockets", "Hand-bound edges", "Adjustable shoulder strap", "Cotton twill lining"],
    specs: [["Material", "Polished calfskin"], ["Dimensions", "28 × 21 × 8 cm"], ["Strap drop", "50 cm, adjustable"], ["Closure", "Concealed magnets"]],
  },
  {
    slug: "carnet-crossbody",
    name: "Carnet Crossbody",
    category: "bags",
    collection: "objects-of-habit",
    price: 8_750_000,
    short: "A slim crossbody in grained leather.",
    description:
      "No larger than the notebook it is named after. Grained calfskin resists scratches, the front zip is within reach of one hand and the wide strap buckles short for evening.",
    colors: [C.cognac, C.noir],
    badges: [],
    featured: false,
    stock: 15,
    popularity: 74,
    releasedAt: "2026-08-30",
    details: ["Zipped front pocket", "Buckled, adjustable strap", "Grained, scratch-resistant leather", "Two card slots"],
    specs: [["Material", "Grained calfskin"], ["Dimensions", "24 × 17 × 5 cm"], ["Strap drop", "56 cm, adjustable"], ["Hardware", "Pale gold"]],
  },
  {
    slug: "cartable-briefcase",
    name: "Cartable Briefcase",
    category: "bags",
    collection: "objects-of-habit",
    price: 21_600_000,
    short: "A satchel-strapped briefcase in bridle leather.",
    description:
      "Two straps, one lock and a hide thick enough to stand on its own. The Cartable is made the way school bags once were, by one person from start to finish. It starts firm and slightly pale, then takes on the colour of your days.",
    colors: [C.cognac, C.noir],
    badges: ["Limited Edition"],
    featured: false,
    stock: 4,
    popularity: 71,
    releasedAt: "2026-09-26",
    details: ["Brass push-lock", "Twin buckled straps", "Three interior compartments", "Fits a 15-inch laptop"],
    specs: [["Material", "Vegetable-tanned bridle leather"], ["Dimensions", "40 × 30 × 12 cm"], ["Hardware", "Solid brass"], ["Care", "Wipe dry, condition twice a year"]],
  },

  /* --------------------------------------------------------------- Shoes */
  {
    slug: "colonne-leather-pump",
    name: "Colonne Leather Pump",
    category: "shoes",
    collection: "atelier-noir",
    price: 6_800_000,
    short: "A pointed pump on a slender, balanced heel.",
    description:
      "The last was recut eleven times to put the weight over the arch, not the toes. What remains is a very simple shoe that can be worn from a morning meeting to the last taxi.",
    colors: [C.noir, C.sand],
    sizes: EU_WOMEN,
    sizeLabel: "EU size",
    badges: ["Best Seller"],
    featured: true,
    stock: 13,
    popularity: 89,
    releasedAt: "2026-06-20",
    details: ["85 mm heel", "Cushioned insole", "Leather sole", "Low-cut vamp"],
    specs: [["Upper", "Calfskin"], ["Heel", "85 mm"], ["Fit", "True to size"], ["Made on", "Last N°8-85"]],
  },
  {
    slug: "cloitre-penny-loafer",
    name: "Cloître Penny Loafer",
    category: "shoes",
    collection: "objects-of-habit",
    price: 6_250_000,
    short: "A polished penny loafer on a light, flexible sole.",
    description:
      "Hand-sewn at the apron, finished with a single strap and set on a sole that bends with the foot. The leather is polished, not coated, so scuffs brush out and the colour deepens every year.",
    colors: [C.cognac, C.noir],
    sizes: EU_MEN,
    sizeLabel: "EU size",
    badges: ["Best Seller"],
    featured: false,
    stock: 20,
    popularity: 83,
    releasedAt: "2026-07-02",
    details: ["Hand-sewn apron", "Cushioned rubber sole", "Leather lining", "Contrast welt"],
    specs: [["Upper", "Polished calfskin"], ["Heel", "25 mm"], ["Fit", "Half sizes, take the lower"], ["Care", "Cedar trees recommended"]],
  },
  {
    slug: "pave-lace-up-boot",
    name: "Pavé Lace-Up Boot",
    category: "shoes",
    collection: "the-quiet-season",
    price: 7_900_000,
    short: "A cap-toe service boot for wet pavements.",
    description:
      "An old service boot, slimmed at the ankle and given a cleaner toe. The leather is waxed until it nearly looks black indoors, then turns brown again in daylight. A storm welt keeps the rain where it belongs.",
    colors: [C.cocoa, C.noir],
    sizes: EU_MEN,
    sizeLabel: "EU size",
    badges: ["New Arrival"],
    featured: true,
    stock: 9,
    popularity: 80,
    releasedAt: "2026-11-18",
    details: ["Stitched toe cap", "Seven-eyelet lacing with hooks", "Storm welt, resoleable", "Waxed cotton laces"],
    specs: [["Upper", "Waxed calfskin"], ["Heel", "30 mm"], ["Fit", "True to size"], ["Care", "Brush, then wax"]],
  },
  {
    slug: "cour-slip-on",
    name: "Cour Slip-On",
    category: "shoes",
    collection: "objects-of-habit",
    price: 4_600_000,
    short: "A woven slip-on with a clean white sole.",
    description:
      "No logo, no laces, no foam theatrics. An open-weave upper that breathes through a Jakarta afternoon, bound by hand at the collar and set on a plain vulcanised sole.",
    colors: [C.stone, C.noir],
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    sizeLabel: "EU size",
    badges: [],
    featured: false,
    stock: 26,
    popularity: 87,
    releasedAt: "2026-04-11",
    details: ["Open-weave upper", "Hand-bound collar", "Vulcanised rubber sole", "Removable insole"],
    specs: [["Upper", "Woven cotton mesh"], ["Sole", "Natural rubber"], ["Fit", "Generous, size down if between"], ["Care", "Spot clean"]],
  },
  {
    slug: "sable-heeled-mule",
    name: "Sable Heeled Mule",
    category: "shoes",
    collection: "atelier-noir",
    price: 5_950_000,
    short: "A padded, square-toed mule on a sculpted heel.",
    description:
      "Two bands of softly padded nappa, folded across the foot and left alone. The heel is turned from beech in the shape of a small hourglass, then wrapped in the same leather as the upper.",
    colors: [C.noir, C.sand],
    sizes: EU_WOMEN,
    sizeLabel: "EU size",
    badges: ["New Arrival"],
    featured: false,
    stock: 0,
    popularity: 78,
    releasedAt: "2026-12-05",
    details: ["Sculpted hourglass heel", "Padded crossover bands", "Square toe", "Leather sole"],
    specs: [["Upper", "Padded nappa leather"], ["Heel", "65 mm"], ["Fit", "True to size"], ["Care", "Wipe with a dry cloth"]],
  },

  /* ------------------------------------------------------------- Watches */
  {
    slug: "meridien-38",
    name: "Méridien 38",
    category: "watches",
    collection: "objects-of-habit",
    price: 24_500_000,
    short: "A two-hand dress watch with a clean dial.",
    description:
      "Hours, minutes and the restraint to stop there. The case is 38 mm across and thin enough to disappear beneath a cuff. It is the watch you check less often, because it asks for less attention.",
    colors: [C.cocoa, C.noir],
    badges: ["Best Seller"],
    featured: true,
    stock: 5,
    popularity: 92,
    releasedAt: "2026-05-30",
    details: ["Domed sapphire crystal", "Applied hour markers", "Quick-release strap", "Two-year atelier guarantee"],
    specs: [["Case", "38 mm steel, 7.2 mm thin"], ["Movement", "Swiss quartz"], ["Strap", "Calfskin, 20 mm"], ["Water resistance", "30 m"]],
  },
  {
    slug: "orbite-36",
    name: "Orbite 36",
    category: "watches",
    collection: "the-quiet-season",
    price: 29_400_000,
    short: "A black dial with the planets drawn around the hour.",
    description:
      "Eight fine orbits are engraved around a small gold sun, and each planet is painted by hand under a loupe. You will read the time from it eventually. Most people look at it for other reasons first.",
    colors: [C.ivory, C.noir],
    badges: ["New Arrival", "Limited Edition"],
    featured: true,
    stock: 2,
    popularity: 81,
    releasedAt: "2026-11-30",
    details: ["Hand-painted planets", "Engraved orbit rings", "Pebbled leather strap", "Numbered edition of 88"],
    specs: [["Case", "36 mm, gold PVD on steel"], ["Movement", "Swiss quartz"], ["Strap", "Pebbled calfskin, 18 mm"], ["Water resistance", "30 m"]],
  },
  {
    slug: "minuit-sub-dial",
    name: "Minuit Sub-Dial",
    category: "watches",
    collection: "atelier-noir",
    price: 31_800_000,
    short: "A black sunray dial with rose-gold numerals.",
    description:
      "The dial is brushed outward from the centre, so it moves from black to graphite as the wrist turns. Two recessed sub-dials sit off axis, a small disagreement in an otherwise orderly face.",
    colors: [C.noir],
    badges: ["Best Seller"],
    featured: false,
    stock: 8,
    popularity: 73,
    releasedAt: "2026-08-08",
    details: ["Sunray-brushed dial", "Two recessed sub-dials", "Applied rose-gold numerals", "Textured leather strap"],
    specs: [["Case", "40 mm, rose-gold PVD bezel"], ["Movement", "Swiss quartz"], ["Strap", "Textured calfskin, 20 mm"], ["Water resistance", "50 m"]],
  },

  /* --------------------------------------------------------- Accessories */
  {
    slug: "ombre-acetate-sunglasses",
    name: "Ombre Acetate Sunglasses",
    category: "accessories",
    collection: "the-quiet-season",
    price: 3_900_000,
    short: "Sculpted frames in hand-polished acetate.",
    description:
      "Milled from a block of plant-based acetate and tumbled in birch chips for three days, which gives an edge no machine can. The lenses are dark enough to be private.",
    colors: [C.noir, C.cocoa],
    badges: ["Best Seller"],
    featured: true,
    stock: 17,
    popularity: 85,
    releasedAt: "2026-06-28",
    details: ["Five-barrel hinges", "Anti-reflective lenses", "Leather case included", "Prescription-ready"],
    specs: [["Frame", "Bio-acetate"], ["Lens", "Category 3, 100% UVA/UVB"], ["Width", "142 mm"], ["Bridge", "20 mm"]],
  },
  {
    slug: "brume-cashmere-wrap",
    name: "Brume Cashmere Wrap",
    category: "accessories",
    collection: "the-quiet-season",
    price: 3_400_000,
    short: "An oversized wrap in hand-knitted cashmere.",
    description:
      "Two metres of undyed cashmere in an open lace stitch, knitted by hand and washed until it softens. Wide enough to cover both shoulders, or to serve as a blanket on a late flight.",
    colors: [C.stone, C.sand, C.noir],
    badges: ["New Arrival"],
    featured: false,
    stock: 22,
    popularity: 82,
    releasedAt: "2026-11-20",
    details: ["Open lace stitch", "Knitted by hand", "Undyed fibres in Stone", "Gift boxed"],
    specs: [["Material", "100% cashmere"], ["Dimensions", "200 × 70 cm"], ["Weight", "240 g"], ["Care", "Dry clean"]],
  },
  {
    slug: "ligne-leather-belt",
    name: "Ligne Leather Belt",
    category: "accessories",
    collection: "objects-of-habit",
    price: 2_450_000,
    short: "A narrow belt with a plain brass buckle.",
    description:
      "Cut from the firmest part of the hide and bevelled by hand. The buckle is solid brass, left unlacquered so it dulls and warms with wear.",
    colors: [C.cognac, C.noir],
    sizes: ["75", "80", "85", "90", "95"],
    sizeLabel: "Length in cm",
    badges: [],
    featured: false,
    stock: 28,
    popularity: 70,
    releasedAt: "2026-03-22",
    details: ["Solid brass buckle", "Five holes", "Hand-bevelled edges", "Contrast topstitch"],
    specs: [["Material", "Bridle leather"], ["Width", "28 mm"], ["Fit", "Measured to the middle hole"], ["Care", "Condition yearly"]],
  },
  {
    slug: "anneau-gold-earrings",
    name: "Anneau Gold Earrings",
    category: "accessories",
    collection: "atelier-noir",
    price: 4_100_000,
    short: "Heavy, polished hoops in gold vermeil.",
    description:
      "Carved in wax, cast in silver and finished in a heavy layer of gold. The curve is slightly irregular, because it was drawn by a hand and we chose to keep the evidence.",
    colors: [C.gold, C.silver],
    badges: ["Best Seller"],
    featured: true,
    stock: 19,
    popularity: 88,
    releasedAt: "2026-07-27",
    details: ["Lost-wax cast", "2.5 micron gold layer", "Hinged post closure", "Sold as a pair"],
    specs: [["Material", "18k gold vermeil on sterling silver"], ["Diameter", "24 mm"], ["Weight", "6 g each"], ["Care", "Keep dry, store flat"]],
  },

  /* ----------------------------------------------------------- Fragrance */
  {
    slug: "eau-de-minuit",
    name: "Eau de Minuit",
    category: "fragrance",
    collection: "atelier-noir",
    price: 3_650_000,
    short: "Smoked vetiver, black tea and dry amber.",
    description:
      "The atelier after everyone has gone home: warm wood, cold tea, a coat left over a chair. It opens with bergamot, turns smoky within the hour and stays close to the skin until morning.",
    colors: [],
    badges: ["Best Seller"],
    featured: true,
    stock: 24,
    popularity: 94,
    releasedAt: "2026-06-10",
    details: ["Top: bergamot, black tea", "Heart: vetiver, iris", "Base: amber, cedar", "Eau de parfum"],
    specs: [["Volume", "100 ml"], ["Concentration", "Eau de parfum, 18%"], ["Longevity", "8 to 10 hours"], ["Bottle", "Refillable glass"], ["Perfumed with", "Javanese vetiver"]],
  },
  {
    slug: "fleur-de-coton",
    name: "Fleur de Coton",
    category: "fragrance",
    collection: "the-quiet-season",
    price: 3_200_000,
    short: "Clean linen, orange blossom and white musk.",
    description:
      "A sheet drying in a courtyard, somewhere warm. Orange blossom gives it light, musk gives it skin, and a trace of salt keeps it from ever becoming sweet.",
    colors: [],
    badges: ["New Arrival"],
    featured: true,
    stock: 30,
    popularity: 83,
    releasedAt: "2026-12-08",
    details: ["Top: orange blossom, pear", "Heart: cotton flower, sea salt", "Base: white musk", "Eau de parfum"],
    specs: [["Volume", "100 ml"], ["Concentration", "Eau de parfum, 15%"], ["Longevity", "6 to 8 hours"], ["Bottle", "Refillable glass"], ["Character", "Soft, luminous"]],
  },
  {
    slug: "santal-n8",
    name: "Santal N°8",
    category: "fragrance",
    collection: "objects-of-habit",
    price: 4_250_000,
    short: "Creamy sandalwood, cardamom and suede.",
    description:
      "Our eighth trial, and the only one we kept. Sandalwood is usually made louder; we made it quieter, with cardamom at the edges and a suede note that recalls the inside of a good bag.",
    colors: [],
    badges: ["Best Seller", "Limited Edition"],
    featured: true,
    stock: 7,
    popularity: 96,
    releasedAt: "2026-09-01",
    details: ["Top: cardamom, violet leaf", "Heart: sandalwood, papyrus", "Base: suede, tonka", "Extrait de parfum"],
    specs: [["Volume", "100 ml"], ["Concentration", "Extrait, 24%"], ["Longevity", "10 to 12 hours"], ["Bottle", "Refillable glass"], ["Character", "Warm, intimate"]],
  },
  {
    slug: "ambre-du-soir",
    name: "Ambre du Soir",
    category: "fragrance",
    collection: "objects-of-habit",
    price: 3_950_000,
    short: "Amber resin, clove and burnt orange.",
    description:
      "A fragrance for the hour before dinner. Clove and orange peel arrive first, then resin settles over everything like low light across a table.",
    colors: [],
    badges: [],
    featured: false,
    stock: 16,
    popularity: 72,
    releasedAt: "2026-08-21",
    details: ["Top: burnt orange, clove", "Heart: rose, benzoin", "Base: amber, vanilla pod", "Eau de parfum"],
    specs: [["Volume", "100 ml"], ["Concentration", "Eau de parfum, 18%"], ["Longevity", "8 to 10 hours"], ["Bottle", "Refillable glass"], ["Character", "Rich, resinous"]],
  },
];

/** The whole catalogue. Every page, card and total reads from this list. */
export const PRODUCTS: Product[] = DRAFTS.map((draft, index) => ({
  ...draft,
  id: `${PREFIX[draft.category]}-${String(index + 1).padStart(3, "0")}`,
  images: PRODUCT_IMAGES[draft.slug] ?? [],
}));

const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

export const getProductById = (id: string) => BY_ID.get(id);
export const getProductBySlug = (slug: string) => BY_SLUG.get(slug);

export const byNewest = (a: Product, b: Product) => b.releasedAt.localeCompare(a.releasedAt);
export const byPopularity = (a: Product, b: Product) => b.popularity - a.popularity;

export const newArrivals = (list = PRODUCTS) =>
  list.filter((p) => p.badges.includes("New Arrival")).sort(byNewest);
export const bestSellers = (list = PRODUCTS) =>
  list.filter((p) => p.badges.includes("Best Seller")).sort(byPopularity);

/** Same collection first, then same category, then whatever people like most. */
export function relatedProducts(product: Product, count = 4): Product[] {
  const score = (p: Product) =>
    (p.category === product.category ? 60 : 0) +
    (p.collection === product.collection ? 45 : 0) +
    p.popularity / 4;
  return PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export function searchProducts(query: string, list: Product[] = PRODUCTS): Product[] {
  const fold = (s: string) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return list.filter((p) => {
    const text = fold(
      [p.name, p.category, p.short, p.collection, ...p.badges, ...p.details, ...p.colors.map((c) => c.name), ...p.specs.map((s) => s[1])].join(" "),
    );
    return terms.every((t) => text.includes(t));
  });
}

export const PRICE_BOUNDS = {
  min: Math.min(...PRODUCTS.map((p) => p.price)),
  max: Math.max(...PRODUCTS.map((p) => p.price)),
};
