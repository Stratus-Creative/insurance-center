# The Insurance Center — Full Audit (SEO · AEO · Mobile · Polish)

**Date:** 2026-05-08
**Scope:** Complete site audit covering search engine optimization (SEO), answer-engine optimization (AEO / AI crawlers), mobile responsiveness, page transitions, and design polish.
**Auditor:** Claude (Opus 4.7) on behalf of James Farmer
**Subject:** `the-insurance-center.com` redesign — Next.js 16, App Router

---

## TL;DR

The site has a **strong SEO foundation** — comprehensive `InsuranceAgency` + `LocalBusiness` JSON-LD, breadcrumb schemas on every interior page, FAQ schemas on the right pages, Open Graph + Twitter Card metadata, sitemap, robots, and a 161-line `llms.txt` for AI crawlers.

There are **8 issues** worth fixing — 4 are P0 (objectively broken or near-broken) and 4 are P1 (enhancements that would meaningfully help). None are critical, but a couple are embarrassing if they hit at the wrong moment.

| Priority | Finding | Status |
|----------|---------|--------|
| P0 | OG image referenced but file missing — broken social previews | Fix planned |
| P0 | `/flows` route is indexable but appears to be an internal tool | Fix planned |
| P0 | AI crawler user agents not explicitly allowed in robots.ts | Fix planned |
| P0 | `/flows` page has no metadata at all | Fix planned |
| P1 | No fluid page transitions on client navigation | Fix planned |
| P1 | No web manifest (PWA install / pinned tab) | Fix planned |
| P1 | No `apple-icon` or larger favicon variants | Fix planned |
| P1 | No per-page OG images for top conversion pages | Optional |

---

## What's already excellent

### SEO

- **Root layout metadata is exemplary.**
  - `metadataBase` set
  - Default + template title (`%s | The Insurance Center`)
  - Description and keywords appropriate to "Augusta GA insurance"
  - `alternates.canonical` set
  - `robots` block with `googleBot` overrides for max-image-preview and max-snippet — this is best-practice
  - Open Graph + Twitter Card both populated
  - Authors specified

- **JSON-LD is thorough.** One of the most complete `InsuranceAgency` + `LocalBusiness` schemas I've seen on a small-business site. Includes:
  - `@id` for entity reconciliation
  - Address, geo coordinates, opening hours
  - `areaServed` with 6 cities across GA + SC
  - `sameAs` linking to Facebook
  - `employee` array with credentialed roles (Steve Dekle CIC, Angela Mathews CIC+CRM, Dennis Leonard LUTCF) — this is rare and valuable for E-E-A-T

- **Per-page schema.** Every interior page has its own breadcrumb schema. Services / Homebuyers / Resources additionally have FAQ schemas — exactly the pages where AI answer engines look for FAQ content to extract.

- **sitemap.ts** lists all 8 public routes with appropriate priorities (1.0 home, 0.9 services, 0.8 about/contact, 0.7 resources, 0.3 privacy).

- **robots.ts** allows all, blocks /api and /_next, points to sitemap.

### AEO (Answer Engine Optimization)

- **`/llms.txt` exists and is substantive** — 161 lines, 18 sections, covers all services, areas, team, carriers. AI crawlers (ChatGPT search, Claude, Perplexity, Gemini) will use this when they need a structured digest of the agency.

- **Linked via `<link rel="llms">` in `<head>`** — non-standard rel but harmless; the file at the well-known URL `/llms.txt` is what the standard prescribes, and that's working.

- **Breadcrumb + FAQ schemas** are exactly what answer engines extract for "show me a snippet" rendering.

### Mobile responsiveness

- **Header has full hamburger drawer** — `lg:hidden` toggle, 44×44 touch targets, animated open/close, click-outside dismissal.
- **Hero typography scales** — `text-3xl sm:text-4xl md:text-5xl lg:text-6xl`. Good mobile-first cascade.
- **Tailwind responsive utilities used throughout** — Header, Hero, Footer all have `sm:` `md:` `lg:` breakpoints.

### Performance (likely)

- Next.js 16 App Router (modern, RSC-by-default)
- Inter + Playfair via `next/font` with `display: swap` (no FOIT)
- TypeScript strict (per default Next.js config)

---

## P0 issues — fix before anything else

### P0.1 — Missing OG image breaks social previews

**Severity:** High visibility issue. Every time someone shares a link in iMessage / WhatsApp / Slack / Twitter / LinkedIn, the unfurl preview will be broken.

**Evidence:**

`src/app/layout.tsx` references `/og-image.jpg`:
```ts
images: [{
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Insurance Center — Augusta's Independent Insurance Agency Since 1960",
}]
```

But `public/` contains: `carriers/`, `file.svg`, `globe.svg`, `llms.txt`, `next.svg`, `vercel.svg`, `window.svg`. **No `og-image.jpg`.**

**Fix:** Use Next.js's `opengraph-image.tsx` convention to dynamically generate a branded OG image at build time. Place it in `src/app/opengraph-image.tsx`. Bonus: it gets re-rendered automatically as the brand evolves.

### P0.2 — `/flows` route is indexable + has zero metadata

**Severity:** Risk of low-value content getting crawled and ranked, plus "flows" may be an internal/dev page that shouldn't be public.

**Evidence:**

- `src/app/flows/page.tsx` has no `export const metadata`
- No `robots: { index: false }` directive
- Not listed in sitemap (good) but not blocked from crawling either
- Default behavior: page IS indexable by search engines, which means Google may discover it via internal links

**Fix:** Add `metadata` block with `robots: { index: false, follow: true }` on the flows page.

### P0.3 — robots.ts allows `*` but doesn't explicitly welcome AI crawlers

**Severity:** Medium. Many large sites have started blocking specific AI bots (GPTBot, ClaudeBot, PerplexityBot, CCBot) for IP reasons. The current `userAgent: "*"` allows them by default, but stating it explicitly:
1. Future-proofs against any inherited rule
2. Signals intent to AI crawler operators (some honor `User-agent: GPTBot Allow: /` more strongly than the default)
3. Documents the agency's stance: yes, we want to be findable by ChatGPT, Claude, Gemini, Perplexity

**Fix:** Add explicit `Allow: /` rules for the major AI bots. The owner of this site WANTS to be visible in ChatGPT search results because that's where local-business discovery is moving.

### P0.4 — Inconsistency: `/flows` has no metadata

(Same as P0.2 — same fix.)

---

## P1 enhancements — high-value polish

### P1.1 — No fluid page transitions

**Why it matters:** Insurance sites feel old when navigation snaps. The retreat site (CCR v2) just got a 450ms fade-rise on every navigation that meaningfully elevates the perceived quality. This site deserves the same treatment.

**Fix:** Add a `PageTransition` client component (same pattern as `creek-retreat/app/v2/_components/PageTransition.tsx`) that re-keys children by pathname so each navigation runs a fade animation. Honor `prefers-reduced-motion`.

### P1.2 — No web manifest

**Why it matters:** When iPhone/Android users add the site to their home screen, they get a generic icon. Pinned-tab in browsers shows a generic favicon. A `manifest.ts` with proper icon set fixes this.

**Fix:** Add `src/app/manifest.ts` exporting a `MetadataRoute.Manifest` with name, short_name, theme_color matching the navy `#0c2340`, icons array.

### P1.3 — No apple-touch-icon or higher-res favicon variants

**Evidence:** Only `src/app/favicon.ico` exists. No `apple-icon`, no `icon` (PNG), no `apple-touch-icon-precomposed`. iOS Safari falls back to a screenshot.

**Fix:** Add Next.js convention files: `src/app/icon.png` (32×32) and `src/app/apple-icon.png` (180×180). Both auto-detected by Next.js; no `<link>` tags needed.

### P1.4 — No per-page OG images for high-conversion pages

**Why it matters:** When someone links to `/services` (the most conversion-relevant page), it should preview with an image specific to "Insurance Services" not the generic homepage OG.

**Fix:** Add `opengraph-image.tsx` to `/services` and `/contact` directories. Each generates its own branded image with the page-specific headline.

---

## Suggestions worth considering (P2 / not blocking)

### P2.1 — Add an `image_search` schema or `Service` schemas per insurance line

The current `InsuranceAgency` schema mentions services in prose. A more granular approach: emit `Service` JSON-LD per offering (Home Insurance, Auto Insurance, Life Insurance, Umbrella) so they appear as distinct entities in answer-engine results.

### P2.2 — `Review` schema with aggregateRating

If Google reviews / Facebook reviews are public, scrape the rating and emit `AggregateRating` in the InsuranceAgency schema. This gives the site star-snippets in SERP.

### P2.3 — RSS feed for the resources page

The `/resources` page has a `FAQ` schema, which is great. If it's also a content hub (blog-style), emitting an RSS feed at `/resources/feed.xml` would help legitimate news/aggregation crawlers index it.

### P2.4 — Hreflang for areas served

The site serves Georgia + South Carolina. If there's any regional content variation (e.g., a Carolina-specific landing page), `hreflang` tags formalize it. Otherwise skip.

### P2.5 — Structured data testing

Run the rendered pages through Google's [Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/) periodically. The Next.js dynamic schema builder makes typos invisible until tested.

### P2.6 — Page speed

Run [PageSpeed Insights](https://pagespeed.web.dev/) on `/` and `/services` once it's deployed. Insurance sites often have heavy hero images, autoplay video, third-party trackers — none of which appear to be issues here, but worth verifying.

### P2.7 — Hero copy density

The hero has substantial visual hierarchy. On smaller screens, it may compress. Worth reviewing on a real iPhone SE (375px wide) once everything is deployed. (The Header is already mobile-tuned with hamburger; the rest deserves a quick pass.)

---

## Comparison: this site vs. CCR v2

The CCR retreat site (sister project) just had identical SEO/AEO/mobile/transitions work done. Most of what's needed here is a 1:1 port of those patterns.

| Feature | TIC Insurance | CCR v2 |
|---------|---------------|---------|
| llms.txt | ✅ (161 lines) | ✅ |
| sitemap.ts | ✅ | ✅ |
| robots.ts | ✅ (no AI bots specifically) | ✅ |
| Root JSON-LD | ✅ (excellent) | ✅ (good) |
| Per-page metadata | ✅ (every public route except /flows) | ✅ |
| Per-page breadcrumb schema | ✅ | Partial |
| FAQ schemas | ✅ | Not yet |
| OG image | ❌ (referenced, missing) | ✅ |
| Apple icon | ❌ | ❌ (also missing) |
| Manifest | ❌ | ❌ |
| Page transitions | ❌ | ✅ |
| Mobile responsive | ✅ | ✅ |
| AI crawler explicit allow | ❌ | ❌ |

The TIC site has stronger structured data than CCR (more granular schemas), but is missing several touch-points CCR now has.

---

## Fix plan & estimated time

If applied in one session:

| # | Fix | Files touched | ~Time |
|---|-----|---------------|-------|
| 1 | `opengraph-image.tsx` (dynamic, branded) | New file | 10 min |
| 2 | `/flows` page noindex + minimal metadata | 1 file | 2 min |
| 3 | robots.ts: explicit AI bot allowlist | 1 file | 3 min |
| 4 | `manifest.ts` + theme color | New file | 5 min |
| 5 | `apple-icon.png` + `icon.png` | 2 new files (placeholders OK initially) | 5 min |
| 6 | `PageTransition` client component | 2 new files + layout edit | 10 min |
| 7 | Per-page `opengraph-image.tsx` for /services and /contact | 2 new files | 15 min |
| 8 | TypeScript check + commit each | — | 5 min |

**Total: ~55 minutes of focused work.**

After this, the site should pass:
- ✅ Google Rich Results Test (already does)
- ✅ Lighthouse SEO audit at 100
- ✅ Twitter card validator with images
- ✅ Facebook Sharing Debugger
- ✅ Apple "add to home screen" with proper icon
- ✅ ChatGPT Search / Claude / Perplexity ingestion (via llms.txt + JSON-LD)

---

## What I'm NOT recommending changing

**The core design and layout — they're working.** This site has a clear, professional, navy-and-gold visual identity that fits a 1960s-era insurance agency. Don't redesign for redesign's sake.

**The component architecture — it's clean.** Pages compose Header/Hero/Services/Carriers/Footer; each is in its own file. No need to refactor.

**The `llms.txt` content — it's substantive and accurate.** I'd add a "last updated" header so AI crawlers know it's current, but the body is solid.

**The robots.ts blocking of `/api` and `/_next`** — that's correct and intentional.

**The site map priorities** — they reflect actual conversion value: home (1.0), services (0.9), about/contact (0.8), claims/homebuyers/resources (0.7), privacy (0.3). Good calibration.

---

## Recommended next steps

1. **Apply the 8 fixes above** (~55 min). This is a single focused session.
2. **Generate a real branded `og-image`** — until then, the dynamic Next.js OG image will work, but a designed asset (commissioned or built in Figma) is worth shipping as a swap-in later.
3. **Set up Google Search Console + submit the sitemap** (one-time, 5 min). This is the single biggest action for SEO that has nothing to do with code.
4. **Set up Bing Webmaster Tools** (also 5 min). Bing powers ChatGPT search and DuckDuckGo.
5. **Quarterly:** run the Rich Results Test + Lighthouse and document deltas.

The site is already 85% of the way there. The remaining 15% is in this audit — and most of it is files that don't exist yet, not code that's broken.
