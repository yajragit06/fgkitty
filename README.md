# FG Kitty Pet House — website

A bilingual (English / Bahasa Melayu) website for **FG Kitty Pet House**, a cat-focused pet shop in Brunei with branches in **Gadong** and **Tanjung Bunut**. The look follows the clean, friendly layout of the Astroship theme, rebuilt from scratch in Next.js.

- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Zustand · lucide-react
- **Shop:** product catalogue, category filter, product pages, and a cart drawer saved in the browser. Orders go through WhatsApp.
- **Booking:** form for grooming, boarding and consultation. It opens WhatsApp with the booking message ready, sent to the chosen branch's own number.
- **i18n:** `/en/...` and `/ms/...`. `/` redirects based on browser language or the saved choice.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

## Editing content (no code knowledge needed)

All content lives in `src/data/` and `src/i18n/`. Search for `TODO` to find values that still need confirming.

| What | File |
| --- | --- |
| Shop name, main WhatsApp, phone, email, socials, **opening hours & Friday break** | `src/data/site.ts` |
| Branches: address, phone, **WhatsApp per branch**, map location | `src/data/branches.ts` |
| Products, categories, prices (BND, or `null` = "Price on request"), variants, stock | `src/data/products.ts` |
| **Home carousel slides / promo posters** (optional `endsAt` date auto-hides a promo) | `src/data/banners.ts` + `public/images/posters/` |
| Services offered on the booking form | `src/data/services.ts` |
| Customer reviews | `src/data/reviews.ts` |
| All page text (EN / MS) | `src/i18n/en.ts`, `src/i18n/ms.ts` |

### Before going live
1. **WhatsApp numbers:** set each branch's real number in `branches.ts`. Digits only, with country code, e.g. `6731234567`.
2. **Reviews:** the cards are labelled **"Sample"**. Copy real Google reviews (with permission), then set `placeholder: false`. Don't publish invented reviews.
3. **Photos:** put real photos in `public/images/products/` and update each product's `images`. Remove `dangerouslyAllowSVG` from `next.config.ts` once the SVG placeholders are gone.
4. **Brands:** replace the "Brand One…" placeholders in `src/components/home/sections.tsx` (`brandNames`).
5. **About story** in `src/i18n/*.ts` → `about`.
6. **Domain:** set `site.url` (used for SEO metadata).

## Deploy

The site needs one environment variable. See `.env.example`:

| Variable | Example | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://fgkittypethouse.com` | canonical URLs, hreflang, sitemap, Open Graph |

### Vercel (recommended)
1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repo. Vercel detects Next.js automatically, so leave the build settings as they are.
2. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final domain, then click **Deploy**.
3. **Custom domain:** go to Project → Settings → Domains and add `fgkittypethouse.com` and `www.fgkittypethouse.com`. Then at your domain registrar:
   - set an `A` record for `@` → `76.76.21.21`
   - set a `CNAME` for `www` → `cname.vercel-dns.com`

   Vercel adds HTTPS automatically.
4. Every push to the production branch redeploys. Pull requests get preview URLs.

### Netlify (alternative)
1. Go to Netlify → Add new site → Import from Git and pick this repo. The Next.js runtime is installed automatically (build command `npm run build`).
2. Add `NEXT_PUBLIC_SITE_URL` under Site configuration → Environment variables, then deploy.
3. Add your domain under Domain management.

### SEO built in
- `/sitemap.xml`: every page and product in both languages, with hreflang alternates
- `/robots.txt`: allows crawling and links to the sitemap
- A canonical URL and `en`/`ms` hreflang on every page, plus Product JSON-LD on product pages
- Open Graph share image generated per language (`/en/opengraph-image`)

After launch, add the site to [Google Search Console](https://search.google.com/search-console) and submit `/sitemap.xml`. Then link the website from the Google Business profiles for both branches.

## Going full e-commerce later

UI components never talk to data files or WhatsApp directly. They go through `src/lib/commerce.ts`:

```ts
interface CommerceProvider {
  getProducts(filter?); getProduct(slug); getCategories();
  resolveCart(items); checkout(items, locale, branchId) → { url }
}
interface BookingProvider { submit(request, locale) → { url } }
```

To add real checkout, write a new provider (for example Shopify Storefront API, Stripe Checkout or Medusa) whose `checkout()` returns the hosted checkout URL. Then swap the exported `commerce` instance. The cart store (`src/lib/cart-store.ts`) and every component stay the same. `booking` works the same way: swap it for a calendar or booking API.

## Project structure

```
src/
  app/[locale]/        pages: home, shop, shop/[slug], services, booking, branches, about, contact
  components/          layout/, home/, shop/, booking/, ui/
  data/                ← edit content here
  i18n/                config + EN/MS dictionaries
  lib/                 commerce seam, cart store, WhatsApp message builders, hours/slots, formatting
  middleware.ts        locale detection + redirect
```
