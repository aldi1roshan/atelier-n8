# ATELIER N°8

A frontend-only luxury fashion store, built by SHANCORE as a portfolio project. It covers the
whole path from campaign page to order confirmation.

> **This is a demonstration.** ATELIER N°8 is fictional. There is no backend, no database, no real
> sign-in, no payment gateway and no courier. Nothing can be bought and no money can move.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. No environment variables are needed.

To check a production build:

```bash
npm run lint
```

```bash
npm run build
```

```bash
npm run start
```

## What is inside

- **Home**: full-screen campaign, new arrivals, collections, best sellers, house story, categories,
  lifestyle banner, journal gallery, newsletter form.
- **Catalogue**: 30 products in 6 categories, with category, collection, price, availability and
  sort controls. Filters live in the URL, so a filtered view can be shared or bookmarked.
- **Product pages**: gallery, colours, sizes, quantity, specifications, related and recently viewed
  pieces. Quick view opens the same purchase form from any card.
- **Search** that ignores accents ("opera" finds "Opéra").
- **Bag**: slide-over drawer and full page, quantity limits, undo on remove, promo codes.
- **Checkout**: Indonesian address and mobile validation, 38 provinces, three delivery options,
  four payment options, order confirmation.
- **Account**: profile, order history, order detail, wishlist.
- **Content pages**: The House, Collections, Contact, FAQ, Shipping & Returns, Privacy, Terms.

Promo codes to try: `ATELIER10`, `NUMERO8` and `FREESHIP`.

## Structure

```text
app/            Routes, metadata, error and not-found pages
components/
  account/      Sign-in, profile, orders
  cart/         Bag drawer, bag page, summary, promo form
  catalog/      Filters and product listing
  checkout/     Address form, options, payment simulation, confirmation
  content/      FAQ, contact and legal page building blocks
  home/         Home page sections
  layout/       Header, mega menu, mobile menu, search, footer
  motion/       Motion provider and scroll reveals
  product/      Cards, gallery, purchase form, quick view
  ui/           Buttons, fields, dialogs, drawers, toasts
data/           Products, collections, images, delivery, payments, FAQ
lib/            Stores, pricing, validation, orders, formatting, types
public/images/  Local photography, with sources in CREDITS.md
```

Change `data/products.ts` to edit the catalogue. Every card, page and total reads from it.
Each product's photographs are described in `data/product-images.ts` and stored as
`public/images/products/<slug>-<n>.jpg`.

## Main dependencies

| Package | Purpose |
| --- | --- |
| Next.js 16, React 19 | App Router, static generation, image and font optimisation |
| TypeScript | Types across data, stores and components |
| Tailwind CSS 4 | Styling, with design tokens in `app/globals.css` |
| Motion | Scroll reveals, drawers and dialogs |
| Radix UI | Accessible dialog, accordion and slider primitives, in the shadcn/ui style |
| Lucide React | Icons |
| class-variance-authority, clsx, tailwind-merge | Component variants and class names |

## LocalStorage

State is kept in small stores (`lib/persistent-store.ts`, `lib/stores.ts`) and stays in sync between
open tabs. Every key starts with `atelier-n8:v1:`.

| Key | Holds |
| --- | --- |
| `cart` | Products, variants, quantities and promo code |
| `wishlist` | Saved product IDs |
| `recently-viewed` | The last products opened |
| `checkout` | The address and choices typed at checkout |
| `pending-order` | The order between checkout and simulated payment |
| `orders` | Completed demo orders |
| `customer` | The demo profile |

Anything typed at checkout stays in the browser, unencrypted. Use made-up details. The account page
has a button that clears this data.

## What is simulated

The interface reads like a finished store, for presentation. The footer and the Terms page say that
it is a concept store and that orders are not fulfilled. Keep those lines while the site is public.

| Area | What really happens |
| --- | --- |
| Payment (QRIS, virtual account, e-wallet, COD) | A button marks the order as confirmed in this browser. The QRIS artwork cannot be scanned and no account numbers are shown. |
| Orders | Numbers are generated locally. Nobody receives the order. |
| Sign-in | Any name and email are accepted. No password, no authentication. |
| Delivery | Prices and dates are fixed estimates in `data/commerce.ts`. |
| Stock and popularity | Static numbers in `data/products.ts`. |
| Newsletter and contact | Forms validate, then discard what was typed. |

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New > Project** and import it.
3. Keep the detected Next.js settings. There are no environment variables to add.
4. Select **Deploy**.

Or from this folder with the Vercel CLI:

```bash
npx vercel --prod
```

## Photography

Photographs come from Pexels and Unsplash and are stored locally, so there are no remote image
URLs to break. Sources are listed in [public/images/CREDITS.md](public/images/CREDITS.md).
