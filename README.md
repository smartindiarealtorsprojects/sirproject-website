# Smart India Realtors — website prototype

Earthy modern luxury real-estate discovery site. Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (Vercel-compatible)
```

> This machine's C: drive was full during setup, so npm was run with its cache and temp folder on D:
> (`npm_config_cache="D:/sir projects/.npm-cache"`, `TMP`/`TEMP="D:/sir projects/.tmp"`). Not needed on other machines.

## What's real vs placeholder

| Item | Status |
|---|---|
| Logo (`public/brand/`) | **Official.** Transparent cut of the supplied artwork, proportions untouched. Original JPG kept as `sir-logo-original.jpg`. |
| Projects (`src/data/projects.ts`) | **Real projects** from smartindiarealtors.in (6), confirmed by the company. Prices are indicative starting prices. **TS-RERA numbers still missing** (`rera: null` → "available on request") — add them. Photos are representative Unsplash images (`representativeImages: true`) until official builder imagery is supplied. |
| Photography (`public/images/`) | **Temporary.** Unsplash (free for commercial use). Every image is registered in `src/lib/images.ts` with its source URL; swap files and edit the manifest. |
| Copy, stats, partners, testimonials (`src/data/site.ts`) | From smartindiarealtors.in, confirmed by the company (Dec 2026). Partner names are shown as text, not builder logos. |
| Contact details (`src/data/site.ts`) | Empty — shown as "Details coming soon" until filled in. |
| Lead capture | **Demo submission mode** until Supabase is configured (see below). The success screen says so plainly. |

## Structure

```
src/
  app/                    page.tsx (home), properties/, projects/[slug]/, about/, contact/
  components/
    animations/           IntroSequence (brand opening), Reveal / LineReveal
    hero/                 Hero
    navigation/           Navbar (+ mobile menu)
    layout/               Footer, PageHeader
    properties/           CategoryShowcase, PropertyDiscovery (filters)
    projects/             ProjectCard, FeaturedProjects, ProjectGallery, MapPlaceholder
    sections/             WhySection, AboutStory, FinalCta
    forms/                EnquiryForm, EnquiryProvider (modal + useEnquiry / EnquireButton)
  data/                   projects.ts, categories.ts, site.ts
  lib/                    images.ts (image manifest), leads.ts (lead boundary), intro.ts
  styles/globals.css      design tokens (@theme) + component classes
supabase/schema.sql       leads table + RLS
```

**Design tokens** live in `src/styles/globals.css` (`@theme`): sage `#87A96B`, walnut `#5A3E2B`, amber `#D5851F`, beige `#E8DCCB`, olive `#3E4B37`, plus contrast-safe derived tones. Change a value there and it updates site-wide.

## Cinematic intro

`src/components/animations/IntroSequence.tsx` — ~2.8 s, skippable (button or Esc), once per browser session (`sessionStorage`), skipped entirely for `prefers-reduced-motion`. An inline script in `<head>` decides before first paint so the overlay never flashes. To use a future brand film, set `videoSrc` in `src/lib/intro.ts`.

## Connecting Supabase (leads)

1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Copy `.env.example` to `.env.local` and fill `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Restart. `leadMode()` switches from `demo` to `supabase` automatically.

Each lead stores: reference, name, phone (+91 normalised), email, project slug/name, property type, budget, message, `status` (`new` → `contacted` → `site_visit` → `negotiation` → `won`/`lost`), `source` (which button/page), page URL, UTM params and timestamps. RLS lets the public site **insert only**; an authenticated admin dashboard can read/update.

## Deep links

`/properties?type=villas&config=3&budget=1cr-2cr&availability=ready&location=North%20Corridor` — filters are reflected in the URL and shareable.

## Previous prototype

The earlier static HTML version is kept in `_legacy-static/` for reference and can be deleted.

## Fonts

Cormorant Garamond and Inter are self-hosted from `src/fonts/` (OFL, via Fontsource) with `next/font/local`.
`next/font/google` in Next 15.5 could no longer parse Google's font URLs and broke the build, so don't switch back without testing `npm run build`.

## Asset pack imagery (AI-generated)

`public/images/{hero,plots,villas,farmhouses}/*.png` come from the Smart India Realtors asset pack (notes in `design/asset-pack-README.md`, palette board in `design/color-palette-reference.png`).
They are concept renders, flagged `generated: true` in `src/lib/images.ts`, and always shown with an "Illustrative image" tag. They are used only for the hero, intro and category visuals — never on a named project page. Replace them with approved photography when available.
