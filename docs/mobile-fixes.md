# Mobile UX Audit — Fix Log

Audit performed against 375px (iPhone SE) baseline. All changes are mobile-first: fixes apply at the `default` (mobile) breakpoint and scale up via `sm:` / `md:` / `lg:` modifiers.

---

## globals.css

- **Section padding**: Changed from flat `100px 0` to `60px 0` on mobile, `100px 0` at `md:` breakpoint. Prevents oversized whitespace on small screens.
- **Reduced motion**: Added full `@media (prefers-reduced-motion: reduce)` block. Disables `animate-fade-in-up`, `animate-fade-in`, `animate-slide-in-left`, `animate-slide-in-right`, and `animate-float`. Sets `scroll-behavior: auto`.

---

## src/components/Header.tsx

- **Hamburger button**: Replaced bare `p-2` with `flex items-center justify-center min-w-[44px] min-h-[44px]`. Now meets 44×44px Apple HIG / WCAG touch target minimum.
- **Aria**: Added `aria-expanded={isMobileMenuOpen}` to hamburger button for screen-reader state.
- **Mobile nav links**: Added `min-h-[44px] flex items-center` — each link row is now a full 44px tall tap target.
- **Phone link in mobile menu**: Added `min-h-[44px]`.
- **Social icons**: Bumped from `w-10 h-10` to `w-11 h-11` (44px).

---

## src/components/Hero.tsx

- **Hero padding**: `py-32` → `py-24` on mobile to reduce top/bottom dead space.
- **Grid gap**: `gap-12` → `gap-8` on mobile.
- **H1**: `text-4xl` → `text-3xl sm:text-4xl` — prevents heading overflow on 375px.
- **Container px**: `px-6` → `px-4 sm:px-6` — restores 16px gutter on mobile.
- **Left floating card** (`absolute -left-6`): Wrapped with `hidden sm:block` — was causing horizontal overflow on mobile.
- **Right floating card** (`absolute -right-4`): Wrapped with `hidden sm:block` — same overflow issue.
- **Right column shield visual**: Changed to `hidden lg:block` — removed from mobile and tablet entirely. Eliminates overflow risk and keeps mobile layout single-column and clean.

---

## src/components/QuoteForm.tsx

- **Insurance type selector**: `grid-cols-4` → `grid-cols-2 sm:grid-cols-4` — prevents 4-column overflow on 375px.
- **Insurance type buttons**: Added `min-h-[60px]` — generous tap targets on the primary interaction.
- **Email/phone row**: `grid-cols-2` → `grid-cols-1 sm:grid-cols-2` — stacks to single column on mobile to prevent cramped inputs.
- **Container px**: `px-6` → `px-4 sm:px-6`.
- **Section gap**: `gap-16` → `gap-8 lg:gap-16`.
- **Form card padding**: `p-8 lg:p-10` → `p-5 sm:p-8 lg:p-10` — tighter on mobile, comfortable on desktop.

---

## src/components/Testimonials.tsx

- **Featured card padding**: `p-8 lg:p-12` → `p-5 sm:p-8 lg:p-12`.
- **Quote text**: `text-xl lg:text-2xl` → `text-base sm:text-xl lg:text-2xl`.
- **Navigation dots**: Replaced tiny `w-3 h-3` buttons with `min-w-[44px] min-h-[44px]` wrapper buttons containing a visual `<span>` dot. Touch target and visual size are now decoupled. Added `aria-current` on active dot.

---

## src/components/About.tsx

- **Years badge**: Offset reduced from `-top-6 -right-6` to `-top-4 -right-4 sm:-top-6 sm:-right-6` on mobile. Size reduced from `w-28 h-28` to `w-20 h-20 sm:w-28 sm:h-28` — prevents badge from clipping outside the card.
- **Badge text**: `text-3xl` → `text-2xl sm:text-3xl`.
- **Floating bottom-left element** (`absolute -bottom-6 -left-6`): Wrapped with `hidden sm:block` — was causing horizontal overflow on mobile.

---

## src/components/Footer.tsx

- **Link/button items**: Added `py-2 min-h-[44px]` to all footer links and button elements — was as small as 20-24px before.
- **Button variants**: Added `w-full text-left` so tappable area fills the column width.
- **Chevron icons**: Added `flex-shrink-0` to prevent icon from squishing.
- **Privacy Policy link**: Added `py-2 min-h-[44px] inline-flex items-center`.
- **List spacing**: `space-y-3` → `space-y-1` — vertical rhythm is now carried by the `py-2` padding on each item, not list gap.

---

## src/components/HomebuyerCTA.tsx

- **CTA button**: Added `w-full sm:w-auto justify-center` — full-width on mobile, auto-width on sm+.
- **Call link**: Added `justify-center min-h-[44px] px-2`.
- **CTA wrapper**: Added `w-full lg:w-auto` so the flex child expands correctly on mobile.
- **Gap**: `gap-8` → `gap-6 lg:gap-8`.

---

## src/app/homebuyers/homebuyers-client.tsx

- **Hero**: `pt-32 pb-16` → `pt-28 pb-10 sm:pt-32 sm:pb-16`, h1 `text-4xl` → `text-3xl sm:text-4xl`, p `text-xl` → `text-lg sm:text-xl`, px `px-6` → `px-4 sm:px-6`.
- **Main grid gap**: `gap-16` → `gap-8 lg:gap-16`.
- **City/state/zip row**: `grid-cols-2 md:grid-cols-4` → `grid-cols-1 sm:grid-cols-2 md:grid-cols-4`. City field `col-span-2` → `sm:col-span-2` — stacks cleanly on mobile.
- **ZIP input**: `type="text"` → `type="tel" inputMode="numeric"` — triggers numeric keyboard on iOS/Android without losing string behavior.
- **Bottom CTA `<a href="#">`**: Replaced with `<button type="button" onClick={...}>` — invalid anchor anti-pattern replaced with correct semantic element. Added `min-h-[52px]` to both CTA buttons.

---

## src/app/services/services-client.tsx

- **Hero**: h1 `text-4xl` → `text-3xl sm:text-4xl`, p `text-xl` → `text-lg sm:text-xl`, px `px-6` → `px-4 sm:px-6`.
- **Tab nav**: Reduced px, `py-4` → `py-3`. Added `style={{ WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}` for smooth iOS momentum scrolling on the horizontal tab strip.
- **Tab buttons**: `px-6 py-3` → `px-4 sm:px-6 py-3 min-h-[44px]`.
- **CTA section buttons**: Wrapped with `items-stretch sm:items-center`, added `text-center`.

---

## src/app/resources/resources-client.tsx

- Same hero + tab nav fixes as services-client.tsx (above).
- **Content section container**: `px-6 lg:px-8` → `px-4 sm:px-6 lg:px-8` — restores 16px gutter on mobile for all tab content panels.

---

## src/app/about/about-client.tsx

- **Hero**: Same h1/p/px fixes (pattern as above).
- **Stats card badge**: Same offset + size reduction as About.tsx component (above).
- **Team card avatars**: `w-20 h-20` → `w-16 h-16 sm:w-20 sm:h-20`, added `flex-shrink-0` to prevent squish.
- **Team name**: `text-lg` → `text-base sm:text-lg`. Text div gets `min-w-0` to prevent name overflow.
- **CTA buttons**: `items-stretch sm:items-center`, added `text-center`.

---

## src/app/contact/contact-client.tsx

- **Hero**: Same h1/p/px fixes.
- **Main section**: px `px-6` → `px-4 sm:px-6`, gap `gap-16` → `gap-8 lg:gap-16`.
- **Regional section**: px `px-6` → `px-4 sm:px-6`.
- **Map**: Changed from `h-64` fixed-height div to `aspectRatio: '16/9', minHeight: '200px'` inline style with `width="100%" height="100%"` on the iframe. Map now scales proportionally at any viewport width.

---

## src/app/claims/claims-client.tsx

- **Hero**: Same h1/p/px fixes.
- **File Claim / Pay Bill buttons**: `py-2.5` → `py-3 min-h-[44px] inline-flex items-center justify-center` — primary CTAs on this page now meet touch target minimum.

---

## Summary by Audit Dimension

| Dimension | Status |
|-----------|--------|
| Touch targets (44×44px min) | Fixed — Header, Footer, Testimonials dots, all CTAs |
| Typography (16px+ on inputs, scale headings) | Fixed — all h1s scaled to `text-3xl sm:text-4xl` |
| Navigation hamburger | Fixed — button size, aria-expanded |
| Forms (input types, grid reflow) | Fixed — ZIP to tel/numeric, grids stacked |
| Images / media scaling | Fixed — map iframe aspect-ratio |
| Spacing / padding | Fixed — section-padding, container px, card padding |
| Overflow / horizontal scroll | Fixed — floating cards hidden, shield hidden on mobile |
| Interactive components | Fixed — testimonial dots, tab navs, footer buttons |
| Map responsiveness | Fixed — aspect-ratio 16:9 on contact page iframe |
| Quote form at 375px | Fixed — 2-col insurance grid, stacked email/phone |
| Hero section | Fixed — padding, type scale, floating elements suppressed |
| Footer reflow | Fixed — touch targets, list spacing |
| Reduced motion | Fixed — globals.css prefers-reduced-motion block |
