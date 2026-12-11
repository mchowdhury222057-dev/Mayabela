# মায়াবেলা · Mayabela — Premium Bengali Tea

A bilingual (Bengali-first) single-page storefront for a premium Bengali tea brand.
Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, framer-motion and lucide-react.

> **Demo:** products, prices and contact details are placeholders. Checkout creates a
> local "order inquiry" only. Nothing is sent to a server, no payment is taken, and the
> newsletter stores nothing.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

Optional: set `NEXT_PUBLIC_SITE_URL` so Open Graph URLs resolve to your domain.

## Where things live

```
src/
  app/            layout.tsx (fonts, metadata), page.tsx (composes sections), globals.css (tokens), icon.svg
  components/
    layout/       Navbar, MobileMenu, LanguageToggle, BagButton, Footer, SkipLink
    sections/     Hero, BrandStory, ProductCollection, BrewingRitual, BrandBanner, Newsletter
    products/     ProductCard, ProductGrid, ProductQuickView, CategoryFilter
    cart/         CartDrawer, CartItem, CheckoutModal (form), OrderConfirmation, CheckoutFlow, AddedToast
    ui/           Button, Modal + Drawer, SafeImage, Reveal, SectionHeading, QuantitySelector, Ornament
  context/        LanguageContext, CartContext, ShopUIContext, Providers
  data/           products.ts, translations.ts, images.ts   ← edit these to change content
  hooks/          useFocusTrap, useScrollLock, useActiveSection
  lib/            cart.ts, currency.ts, validation.ts, order.ts, storage.ts, utils.ts
  types/          index.ts
```

## Common changes

- **Products and prices:** `src/data/products.ts` is the only source. The cart stores
  product IDs and quantities, never prices.
- **Copy (both languages):** `src/data/translations.ts`. The `en` dictionary is typed
  against `bn`, so a missing key is a compile error.
- **Photography:** `src/data/images.ts`. Remote images must be allowed in
  `next.config.ts → images.remotePatterns`. If a photo fails to load, a local
  illustration is shown in its place.
- **Hero video:** set `heroVideo.src` in `images.ts` (for example `/media/intro.mp4` in `/public`).
  The hero photo becomes the poster.
- **Real orders and payments:** replace `submitOrderInquiry()` in `src/lib/order.ts` with
  a call to your backend. Enable bKash, Nagad or SSLCommerz by flipping `available` in
  `PAYMENT_OPTIONS` once the server-side integration exists.

## Notes

- Cart (`mayabela.cart.v1`) and language (`mayabela.lang`) persist in `localStorage`
  through `useSyncExternalStore`, so server HTML and hydration always match. Corrupt or
  unknown stored data is discarded. If storage is unavailable, the site falls back to
  in-memory state.
- Prices use Bengali digits and lakh grouping (৳১,২০০) in Bengali, and ASCII digits (৳1,200) in English.
- Bangladeshi mobile validation accepts `01XXXXXXXXX`, `+8801…` and `8801…`, written in
  Bengali or ASCII digits, with spaces or dashes.
- Animations respect `prefers-reduced-motion`.
- Photos are from [Unsplash](https://unsplash.com).
