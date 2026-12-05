# Khazana Plus — project handoff

A single-page React app for the Khazana Plus mobile & tablet showroom in Indore.
It is a **demo showroom site**: real navigation, catalogue, filtering, comparison and
WhatsApp enquiry links, with sample catalogue data and no server.

## Run it

```bash
bun install
bun run dev      # http://127.0.0.1:5173
bun run build    # production build into dist/
bun run preview  # preview the production build
bun run logo     # regenerate src/components/Logo.jsx (never hand-edit it)
```

Stack: Vite 7 + React 19 + React Router 7 + Tailwind CSS v4 (`@theme` tokens in
`src/index.css`) + lucide-react icons. No backend, no database, no paid services.

## Design system

Brand red on warm white, Inter only, 8px spacing grid.

| Token | Value | Use |
| --- | --- | --- |
| `--color-accent` (brand red) | `#B32632` | buttons, active nav, accents, WhatsApp |
| `--color-accent-deep` | `#8F1D28` | hover / pressed |
| `--color-soft` | `#F9EDEF` | soft red surfaces, eyebrows |
| `--color-ink` | `#222326` | headings, primary text |
| `--color-slate` | `#62666D` | secondary text |
| `--color-warm` | `#FCFBF8` | page background |
| `--color-paper` | `#FFFFFF` | cards, header, footer |
| `--color-line` | `#E8E5E1` | borders and dividers |
| `--color-signal` | `#197A50` | in-stock status only |

Legacy token names (`bone`, `paper`, `muted`, `blush`, `sand`, `card`) are kept as
aliases of the values above so older pages restyle without rewrites. `marigold*` and
`peacock*` survive only as neutral aliases — they cannot reintroduce the old hues.
`--font-mono` and `--font-serif` both resolve to Inter.

Type scale: `.display-xl` (hero, 36 → 60px), `.display-lg` (section, 26 → 36px),
`.display-md` (24px), product names 15/17px, body 15/16px, nav 14px, meta 12px.
Radii: cards 16px (`rounded-2xl`), buttons and inputs 8px. Shadows are minimal;
`bg-soft` marks highlighted surfaces, never large red backgrounds.

Motion is limited to hover/focus transitions, a 2px card lift, the featured ring
rotation and the offers banner slide. Both carousels pause on hover/focus, never
run for `prefers-reduced-motion` users, and the banner is driven by Embla
(`embla-carousel-react`). There are no scroll reveals, marquees or parallax.

## Wave system

Red runs dark to light down the page. `src/components/Waves.jsx` holds three
pieces: `WaveTransition` (layered red paths that dissolve a red band into the
warm page: `#6D1119 → #8F1D28 → #B32632 → #C95D66 → #E7B3B9 → #FCFBF8`),
`WaveArcs` (translucent contour lines inside the red bands) and `SoftWaves`
(pale red contours on light surfaces). Inner pages use `PageHero`, which pairs
the wine-to-red gradient with those contours and a wave bottom edge.

## Structure

```
src/
  components/
    Layout.jsx        header, mobile drawer, footer, compare tray
    Logo.jsx          generated SVG lockup (full / compact / mark)
    PageHero.jsx      red wave masthead shared by the inner pages
    Waves.jsx         layered wave transition, contour overlays
    FeaturedRing.jsx  interactive 3D ring carousel: 10 cards at a 36° step,
                      radius 200/360/520px, receding cards rise slightly
    OffersBanner.jsx  Embla-powered offers banner for the homepage
    ProductCard.jsx   catalogue and brand-listing card (product photograph)
    FilterPanel.jsx   brand, category, RAM, storage, availability filters
    AvailabilityBadge.jsx, WhatsAppButton.jsx
  context/CompareContext.jsx   compare selection, max 4, persisted in localStorage
  data/catalog.js              sample products, brands, offers, store details
  lib/availability.js          status labels + tones + summary
  lib/seo.js                   per-route title and meta description
  lib/useBottomBar.js          adds `has-bottom-bar` so the footer clears the fixed bar
  pages/                       Home, Products, ProductDetail, Brands, BrandDetail,
                               Offers, Compare, NotFound
public/products/               one studio photograph per catalogue device
```

Routes: `/` · `/products` · `/products/:slug` · `/brands` · `/brands/:slug` ·
`/offers` · `/compare` · `*`. The old `/contact` page was removed: the showroom
details live on the homepage (`/#visit`) and in the footer. The header nav is
Catalogue, Brands, Compare — Offers is reached from the homepage banner and the
footer, not the navbar.

The `*` route renders a custom 404: wine/red wave hero with a ghosted 404 and a
product photo, three shortcut cards (catalogue, brands, showroom) and three
suggested devices.

The catalogue keeps its working behaviour: search, brand/category/RAM/storage/
availability filters, sorting, shareable query-string state, compare tray and
per-variant selection on product pages.

## Rules the site follows

- **No invented prices, discounts or stock counts.** Cards and product pages say
  "Price on enquiry"; every price conversation goes through WhatsApp. Only the
  availability status, variant list and specifications from `src/data/catalog.js`
  are shown.
- **Green appears only on stock badges.** WhatsApp actions are brand red.
- **Product imagery is one photograph per device.** Files live in
  `public/products/<slug>.jpg` and the path is derived in `catalog.js`. Images are
  illustrative studio renders, not manufacturer photography — replace them with
  real product shots when the store supplies them.
- **Header search** navigates to `/products?q=…`; the WhatsApp buttons pre-fill a
  message for the device or offer being viewed.

## Known gaps / next steps

1. **Prices.** There is no price data anywhere, so there is no price sort or price
   filter. If real prices are added to `catalog.js`, add the filter to
   `FilterPanel.jsx` and the sort options in `Products.jsx`.
2. **"Coming soon" status.** `availability.js` supports in stock / low stock / out of
   stock / on request. Add a `coming_soon` state when there is real stock data.
3. **Photography.** Product images are AI studio renders, and there is still no
   showroom photo or brand logo artwork. The visit section uses a stylised map panel
   and brands use monograms. Replace `public/products/*.jpg` with real shots when the
   store supplies them.
4. **Social links.** The footer has no social links because the store has no verified
   accounts; add them next to the copyright when known.
5. **Store details are placeholders** — phone `+91 98765 43210`, WhatsApp
   `919876543210`, "Shop 14, Ground Floor, Crystal Plaza, MG Road, Indore 452001".
   Replace them in `src/data/catalog.js` (`store`) before going live.
6. **Backend.** None. Catalogue, availability and offers are static demo data. A real
   deployment needs an inventory source (API or CMS) wired into `catalog.js`.
7. **SEO** is client-side only (title + description per route via `lib/seo.js`).
   Static hosting with prerendering or a small SSR layer would be needed for crawlers
   that do not run JavaScript.

## Deployment

The site is hosted on Vercel and deployed from GitHub.

- Repository: <https://github.com/Kai-886/khazana-plus>
- Vercel project: `khazana-plus` (team `kaif-db27`)
- Production URL: <https://khazana-plus.vercel.app>
- Every push to `main` builds and promotes a new production deployment.
- Build settings: Bun install (`bun install`), `bun run build`, output `dist`,
  Node 22+ (see `vercel.json` and `engines` in `package.json`).
- `vercel.json` rewrites every path to `index.html` so client-side routes such
  as `/products/iphone-15-pro` work on a hard refresh.

## Verified

- `bun run build` passes (Vite production build, no warnings that block the build).
- Checked in the browser at 390px and 1280px: no horizontal overflow, red wave
  mastheads on every inner page, featured ring renders/rotates (arrow control
  changes the transform), offers banner slides render, product photos load on
  catalogue, product detail, compare and ring, mobile drawer and footer intact.
