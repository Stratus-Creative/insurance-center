# SEO & AEO Audit — The Insurance Center Website Redesign

**Audited:** May 6, 2026  
**Project:** `/Users/jamesfarmer/projectsV2/tic/insurance-redesign`  
**Stack:** Next.js 16, React 19, Tailwind v4, TypeScript  
**Business:** The Insurance Center — Independent Insurance Agency, Augusta GA, est. 1960

---

## Executive Summary

The site has a strong technical foundation (modern stack, solid component architecture, clear brand system) but ships with zero SEO infrastructure. No metadata on any subpage, no structured data, no sitemap, no robots.txt, and no canonical URLs. The content is rich and genuinely useful — the gap is entirely in how that content is exposed to search engines and AI answer engines. All fixable.

---

## Part 1: SEO Audit

### 1.1 Metadata

| Page | Has Metadata | Title Tag | Description | OG Tags | Twitter Card | Canonical |
|------|-------------|-----------|-------------|---------|--------------|-----------|
| `/` (home) | Root only | Generic layout title | Adequate | Partial | None | None |
| `/about` | None | None | None | None | None | None |
| `/services` | None | None | None | None | None | None |
| `/contact` | None | None | None | None | None | None |
| `/claims` | None | None | None | None | None | None |
| `/homebuyers` | None | None | None | None | None | None |
| `/resources` | None | None | None | None | None | None |
| `/privacy` | None | None | None | None | None | None |

**Issues found:**
- `layout.tsx` missing `metadataBase` — OG images and canonical URLs resolve to relative paths (broken)
- No Twitter/X card metadata anywhere
- No `og:image` defined — social shares will render with no image
- All subpages have `'use client'` at the top, making `export const metadata` impossible without a server wrapper pattern
- Keywords field present in layout but generic; no per-page keyword targeting

**Root cause of the per-page metadata gap:** Every subpage (`about`, `services`, `contact`, `claims`, `homebuyers`, `resources`) starts with `'use client'`. Next.js 13+ App Router does not allow `export const metadata` in client components. Fix requires splitting each route into a thin server component (exports metadata) + a client component (holds current interactive logic).

### 1.2 Heading Hierarchy

| Page | H1 | H2s | H3s | Issues |
|------|----|-----|-----|--------|
| Home | "Protecting What Matters Most, Since 1960" (in Hero component) | "Comprehensive Coverage for Every Need", "A Legacy of Protection", + others | Service names, value names | H1 inside `'use client'` Hero — fine for rendering, invisible to SSR crawl |
| About | "Our Story" | "A Family Legacy of Protection", "Our Core Values", "Meet Our Team", "Awards & Recognition", "What People Say", "Ready to Experience the Difference?" | Individual team members, awards, values | Good hierarchy |
| Services | "Insurance Services" | Tab-level: "Home Insurance", "Auto Insurance", "Umbrella Insurance", "Life Insurance" | Coverage types, tips sections | Good; H4 used for coverage items — appropriate |
| Contact | "Contact Us" | "Send Us a Message", "Get in Touch", "Regional Contacts", "Service Areas" | Individual contacts | Good |
| Claims | "Claims & Payments" | "Insurance Carrier Directory", "Helpful Downloads" | Carrier names (H3) | Good |
| Homebuyers | "Buying a New Home?" | Multiple section H2s | Risk tips | Good |
| Resources | "Client Resources" | Tab-level sections | Sub-items | Good |

**Assessment:** Heading hierarchy is well-structured throughout. No H1-skipping, logical nesting. One structural concern: the home page H1 lives inside the `Hero` client component — search engines can read client-rendered H1s, but it's worth noting the dependency on JS execution for the primary H1.

### 1.3 Image Alt Text

| Location | Images | Alt Text | Issues |
|----------|--------|----------|--------|
| Carriers component | 15 carrier logos (hot-linked) | `${carrier.name} logo` | Adequate alt text, but hot-linked from old WordPress domain |
| Claims page | 16 carrier logos (hot-linked) | `${carrier.name} logo` | Same issue |
| About page | No real images — avatar initials only | N/A | Avatars use CSS, not `<img>` |
| Team photos | None (initials-based avatars) | N/A | No real photography |

**Hot-linking issue (Critical for LCP):** All carrier logos are served from `https://the-insurance-center.com/wp-content/uploads/...` — the old WordPress site. This creates:
- LCP dependency on an external domain the client controls (but could fail or be slow)
- No control over caching headers
- Will break if old site is decommissioned
- Core Web Vitals risk

**Recommendation:** Host carrier logos in `/public/carriers/` locally. This requires client to provide the image files or permission to download and self-host them.

### 1.4 Technical SEO Infrastructure

| Item | Status | Priority |
|------|--------|----------|
| `robots.txt` | MISSING | Critical |
| `sitemap.xml` | MISSING | Critical |
| `metadataBase` | MISSING | Critical |
| Canonical URLs | MISSING | High |
| `hreflang` | Not applicable (English-only) | N/A |
| HTTPS | Depends on hosting | Verify at deploy |
| Mobile viewport | Set via Next.js default | OK |
| Font loading | `display: swap` on both fonts | Good |
| Google Analytics | None | Low (client decision) |
| Google Search Console | Cannot verify (no sitemap) | After deploy |

### 1.5 Internal Linking

**Good:**
- Services component links to `/services?tab=home`, `/services?tab=auto`, etc.
- Header nav covers all major sections
- Footer repeats nav links
- CTA buttons route between home quote section and other pages

**Gaps:**
- No breadcrumb navigation on subpages
- Resources and Homebuyers pages don't cross-link to Services
- Claims page doesn't link to Contact for non-listed carriers beyond the phone number
- No structured internal link from home page to `/homebuyers` or `/resources` (key differentiator pages)

### 1.6 Core Web Vitals Signals

| Signal | Assessment |
|--------|-----------|
| LCP | Risk — carrier logos hot-linked from external domain. If that domain is slow or down, LCP tanks. |
| CLS | Low risk — layout is static with fixed header height |
| FID/INP | Low risk — minimal JS interactivity on initial load |
| Font loading | `display: swap` on both fonts — correct |
| Image optimization | `<img>` used instead of Next.js `<Image>` component — no automatic WebP, no lazy loading attributes, no width/height |

### 1.7 Schema.org Structured Data

**Current state:** Zero structured data anywhere on the site.

**Missing schemas (high priority):**

1. `InsuranceAgency` / `LocalBusiness` — Should be on every page (in `<head>` via layout.tsx). Includes name, address, phone, hours, geo coordinates, logo, founding date
2. `FAQPage` — Services page has detailed coverage type Q&A. Resources and Homebuyers pages have explicit question lists. All are prime FAQPage schema candidates
3. `BreadcrumbList` — Every subpage should have breadcrumb schema for Google rich results
4. `Person` — Steve Dekle, Angela Mathews, Dennis Michael Leonard have named profiles on the About page

### 1.8 Mobile-First Signals

The site uses Tailwind responsive classes (`md:`, `lg:`) throughout — mobile-first layout is built in. Header has a mobile hamburger menu with `aria-label`. No obvious mobile-specific issues identified.

---

## Part 2: AEO Audit (Answer Engine Optimization)

AEO targets AI answer engines: Google AI Overviews, ChatGPT browsing, Perplexity, Bing Copilot.

### 2.1 Entity Clarity

| Entity | Clarity | Notes |
|--------|---------|-------|
| Business name | Good | "The Insurance Center" appears consistently |
| Location | Good | "Augusta, GA" + "1499 Ellis St, Augusta, GA 30901" appear in Footer and Contact |
| Phone | Good | "(706) 722-4818" appears in Header, Footer, Contact, Claims |
| Hours | Good | "Mon-Fri 9AM-5PM" in Footer and Contact |
| Founded | Good | "1960" referenced throughout |
| Service area | Good | GA cities, SC cities, NC regions listed on Contact and Footer |

**NAP Consistency Check:**
- Main office: 1499 Ellis St., Augusta, GA 30901 — consistent
- Phone: (706) 722-4818 — consistent
- Peter (regional contact for Middle GA) lists the same phone as main office: 706.722.4818 — likely intentional but worth flagging to client

### 2.2 FAQ Content (AEO Gold)

The site has extensive FAQ-quality content that is NOT marked up as FAQPage schema:

**Services page (per tab):**
- Home: 5 coverage types with name + description, 11 risk management tips
- Auto: 5 coverage options with descriptions, 4 young driver tips  
- Umbrella: 3 real-world liability scenarios with explanations, 5 benefit statements
- Life: 4 policy types with descriptions

**Resources page:**
- Homebuyer guide, risk management guide, young drivers guide, coverage decisions guide — all structured as Q&A-style content

**Homebuyers page:**
- 11 risk management tips
- 10 coverage questions (literally a question list)

**This is the highest-ROI AEO opportunity on the site.** Structured as FAQPage schema, these answers can appear directly in Google AI Overviews and Perplexity answers when users search "what does umbrella insurance cover" or "home insurance tips Augusta GA."

### 2.3 Factual, Citable Content

The site has specific, verifiable facts that AI engines can cite:
- "Since 1960" (founding year)
- "15+ insurance carriers"
- "10,000+ policies protected"
- Steve Dekle: "Risk Management and Insurance degree from University of Georgia (cum laude)"
- Dennis Michael Leonard: "37+ years in the insurance industry", "LUTCF designation", "Million Dollar Round Table member"
- Award names (Travelers Elite, Grange Senior Partner, etc.) on About page

These are strong AEO signals when properly marked up in structured data.

### 2.4 Content Completeness

| Content Area | Completeness |
|-------------|-------------|
| Who they are | Strong (About page) |
| What they offer | Strong (Services page) |
| Where they serve | Strong (Contact, Footer) |
| How to contact | Strong (Contact, Footer, Header) |
| Why choose them | Strong (Awards, team bios) |
| How to file a claim | Strong (Claims page) |
| Homebuyer guidance | Strong (Homebuyers + Resources) |
| Email address | Missing — only phone/form |
| FAQs as schema | Missing |
| Google Business Profile link | Missing |

### 2.5 E-E-A-T Signals (Experience, Expertise, Authoritativeness, Trust)

| Signal | Present | Notes |
|--------|---------|-------|
| Named experts with credentials | Yes | Steve Dekle CIC, Angela Mathews CIC CRM, Dennis Leonard LUTCF |
| Years in business | Yes | 60+ years, founded 1960 |
| Carrier-level awards | Yes | 6 named awards on About page |
| Physical address | Yes | 1499 Ellis St, Augusta GA 30901 |
| Phone number | Yes | (706) 722-4818 |
| Professional certifications | Yes | CIC, CRM, LUTCF designations |
| Client testimonials | Yes | 4 professional testimonials on About page |
| Google Business Profile | Missing | High priority for local AEO |
| Real staff photos | Missing | Initials-based avatars weaken trust signals |
| License/regulatory info | Missing | State insurance license numbers strengthen E-E-A-T |

---

## Part 3: Implemented Fixes

The following fixes were implemented directly in the codebase:

### 3.1 layout.tsx — metadataBase, Twitter Cards, OG Image, Canonical
- Added `metadataBase: new URL('https://www.the-insurance-center.com')`
- Added Twitter card metadata (`summary_large_image`)
- Added `alternates.canonical` for root
- Added `og:image` reference

### 3.2 robots.ts — New file
- Created `src/app/robots.ts` (App Router convention)
- Allows all crawlers, points to sitemap URL

### 3.3 sitemap.ts — New file
- Created `src/app/sitemap.ts` (App Router convention)
- Includes all public routes with `lastModified`, `changeFrequency`, `priority`

### 3.4 Server wrapper pattern — All 6 'use client' subpages
Each subpage was split into:
- `page.tsx` — Server component that exports `metadata` and renders the client component
- `[page]-client.tsx` (or inline export) — The existing client component logic

**Pages refactored:**
- `/about/page.tsx`
- `/services/page.tsx`
- `/contact/page.tsx`
- `/claims/page.tsx`
- `/homebuyers/page.tsx`
- `/resources/page.tsx`

### 3.5 Per-page metadata
Each page now exports unique `title`, `description`, `openGraph`, `twitter`, and `alternates.canonical`.

### 3.6 JSON-LD Structured Data
- `InsuranceAgency` + `LocalBusiness` schema added to root layout (appears on all pages)
- `FAQPage` schema added to Services, Resources, and Homebuyers pages
- `BreadcrumbList` schema added to all subpages

---

## Part 4: What Requires Client Action

These items cannot be implemented without information or assets from the client:

### Must Have (Blocking Launch)
1. **Real domain confirmation** — `metadataBase` is set to `https://www.the-insurance-center.com`. Confirm this is the intended production domain. If they're keeping the old WordPress site, a subdomain (e.g., `new.the-insurance-center.com`) should be chosen now.
2. **OG image (1200×630px)** — Social sharing requires a real image. Current placeholder is the logo mark. Client should provide a branded graphic or agency photo.
3. **Google Maps embed URL** — The current embed URL uses placeholder coordinates (`!2d-81.982641!3d33.479995`) that may not point precisely to 1499 Ellis St. Client should generate a fresh embed from Google Maps.
4. **Form backend** — QuoteForm and Contact form currently `console.log` submissions. No email is sent. Client needs to decide on Resend, Formspree, or equivalent.

### Should Have (First Month)
5. **Carrier logos self-hosted** — All logos hot-linked from old WordPress domain. Client should provide logo files for hosting in `/public/carriers/`. LCP impact if old site is decommissioned.
6. **Real staff photos** — Initials-based avatars weaken E-E-A-T. Professional headshots for Steve Dekle, Angela Mathews, Dennis Leonard.
7. **Google Business Profile URL** — Link to GBP from footer strengthens local SEO. Client should provide or confirm the profile URL.
8. **Insurance license numbers** — State license numbers (GA, SC, NC) strengthen E-E-A-T for insurance-specific trust signals. Client to provide.
9. **Download PDFs** — The Claims page downloads section has placeholder cards with no actual file links. Client needs to provide PDF files.
10. **Email address** — Site has no published email. Even a `contact@` address improves accessibility and E-E-A-T.

### Nice to Have (Quarter 1)
11. **Google Analytics / GA4** — No analytics tracking. Client needs to provide a GA4 Measurement ID.
12. **Google Search Console verification** — After deploying the sitemap, verify ownership in GSC.
13. **Review schema (Google)** — If client has Google Business reviews, those reviews can be structured as `Review` schema to display star ratings in search.
14. **Peter's phone clarification** — Regional contact "Peter (Middle GA)" lists (706) 722-4818, the same as the main office. Confirm if this is intentional.
