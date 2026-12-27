export const FAQ: { topic: string; items: { title: string; content: string }[] }[] = [
  {
    topic: "About this demo",
    items: [
      { title: "Is ATELIER N°8 a real brand?", content: "No. It is a fictional fashion house created by SHANCORE to demonstrate design and frontend work. The products, prices, stock levels and people are invented." },
      { title: "Will I be charged if I place an order?", content: "No. The checkout is a simulation from start to finish. No payment provider is connected, no payment details are requested, and pressing “Simulate Successful Payment” only updates this browser." },
      { title: "Where does my information go?", content: "Nowhere. Your bag, wishlist, checkout details and demo orders are kept in your browser’s local storage. You can remove all of it from the demo account page with “Clear demo data”." },
    ],
  },
  {
    topic: "Products and sizing",
    items: [
      { title: "How do I choose a size?", content: "Each product page has a Fit line under Specifications. Clothing runs from XS to XL. Shoes use EU sizes, and belts are measured in centimetres to the middle hole." },
      { title: "Are the colours accurate?", content: "The first colour listed is the one photographed. Other colours are shown as swatches. Leather and undyed cashmere vary slightly from piece to piece." },
      { title: "What does Limited Edition mean?", content: "The piece belongs to a numbered run that will not be repeated. The number appears inside the piece, and the remaining stock is shown on the product page." },
      { title: "Can I repair something I own?", content: "In our story, always. Knitwear comes with matching yarn, welted and Blake-stitched shoes can be resoled, and fragrance bottles can be refilled." },
    ],
  },
  {
    topic: "Orders and payment",
    items: [
      { title: "Which payment methods are shown?", content: "QRIS, Bank Transfer / Virtual Account, E-Wallet and Cash on Delivery. All four are demo screens that explain what would happen in a live store." },
      { title: "Do the promo codes work?", content: "Yes, within the demo. ATELIER10 takes 10% off, NUMERO8 takes Rp 800.000 off orders over Rp 8.000.000, and FREESHIP removes the delivery fee. One code applies per order." },
      { title: "Can I see past orders?", content: "Yes. Demo orders are listed in the demo account, in the same browser you used to place them. They cannot be opened on another device." },
    ],
  },
  {
    topic: "Delivery",
    items: [
      { title: "Where would you deliver?", content: "The checkout covers all 38 Indonesian provinces. Fees and delivery times change with the address and are demo estimates." },
      { title: "When is Same-Day Delivery offered?", content: "When the address is within Jabodetabek: Jakarta, Bogor, Depok, Tangerang and Bekasi. For every other city, the option is shown but cannot be selected." },
    ],
  },
];
