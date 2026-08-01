# Floor Trend — Website

A modern, bilingual (Albanian / English) marketing site for **Floor Trend**, a laminate
flooring supplier and installer serving Tetovo, Gostivar, and all of North Macedonia.

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## What's included

- **6 pages**: Home, About, Products, Installation, Gallery, Contact — all in `app/`.
- **Bilingual content** (Albanian default, English toggle) via `lib/i18n/` — a single
  dictionary (`dictionary.ts`) drives every page, switched with a React context
  (`LanguageContext.tsx`) and persisted in `localStorage`.
- **Dark mode** via `lib/ThemeContext.tsx` (class-based, respects system preference on
  first load, toggle in the navbar).
- **Design system** in `tailwind.config.ts`: warm oak/beige/charcoal palette, forest green
  as the primary accent, gold as a secondary accent; Fraunces for display type, Inter for
  body copy, JetBrains Mono for specs/labels/eyebrows.
- **Signature visual motif**: `components/PlankDivider.tsx`, a repeating tongue-and-groove
  "click-lock" SVG edge (the same joint profile used to fit two laminate boards together),
  used as a section divider throughout the site instead of a plain line. The hero
  (`components/Hero.tsx`) extends the idea further: the background is built from individual
  board strips that animate in row by row on load.
- **Interactive components**: quote request modal (triggerable from anywhere via
  `lib/QuoteModalContext.tsx`), product filter + search, gallery filter + lightbox,
  before/after slider, animated stat counters, testimonials carousel, FAQ accordion,
  floating WhatsApp button, scroll-to-top button, cookie consent banner.
- **SEO**: per-page metadata, Open Graph + Twitter cards, JSON-LD `HomeAndConstructionBusiness`
  structured data in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.
- **Accessibility**: visible keyboard focus states, `aria-label`/`aria-pressed`/`aria-expanded`
  on interactive controls, `prefers-reduced-motion` handling in `app/globals.css`.

## Placeholder imagery

Every "photo" on the site (hero, product cards, gallery, about) is a CSS/SVG wood-tone
placeholder (`components/WoodPlaceholder.tsx`) rather than a real photograph — this keeps
the project dependency-free and ready to run offline. Swap these out with real product and
project photography before launch:

1. Drop photos into `public/images/`.
2. Replace the relevant `<WoodPlaceholder ... />` usage with `next/image`, e.g.:
   ```tsx
   import Image from "next/image";
   <Image src="/images/products/oak-natura.jpg" alt="Oak Natura laminate" fill className="object-cover" />
   ```
3. The `tone` props on `WoodPlaceholder` map roughly to how warm/dark each real photo should be,
   useful as a guide when sourcing replacements.

## Content

- Product and project data lives in `lib/data.ts` — edit names, specs, categories, and
  descriptions (each has a `sq` and `en` string) directly there.
- All UI copy (nav, hero, section headers, FAQ, footer, etc.) lives in
  `lib/i18n/dictionary.ts`.
- Company contact details (phone, email, addresses, map embed, WhatsApp number) are set in
  `components/Footer.tsx`, `components/ContactSection.tsx`, `components/QuoteModal.tsx`,
  and `components/WhatsAppButton.tsx` — replace the placeholder numbers/addresses with the
  real ones.
- The contact form and quote modal are front-end only right now (they just show a success
  state on submit). Wire `handleSubmit` in `components/ContactSection.tsx` and
  `components/QuoteModal.tsx` up to your form backend of choice (e.g. an API route, Formspree,
  or email service) before launch.

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata, JSON-LD, providers
  page.tsx             Home
  about/page.tsx
  products/page.tsx
  installation/page.tsx
  gallery/page.tsx
  contact/page.tsx
  sitemap.ts
  robots.ts
  not-found.tsx
  icon.svg
  globals.css
components/            All UI components (see above)
lib/
  data.ts              Product / project / testimonial data
  i18n/                Dictionary + language context
  ThemeContext.tsx      Dark mode
  QuoteModalContext.tsx Global quote-modal state
```
