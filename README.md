# Taraana Modern — Concept II, "Modern Art House"

A redesign concept for [Taraana Academy of Kathak](https://taraanaacademy.in),
Chennai. One of two independent concepts; the sibling is `../taraana-heritage`.

## Design direction

A contemporary Indian performing arts studio that respects tradition while
embracing modern design.

- Off-white ground (`#F4F2ED`), charcoal type (`#141312`), terracotta accent
  (`#BE4E27`) with saffron (`#E0913A`)
- Syne for oversized display type, DM Sans for body, JetBrains Mono for the
  monospace micro-labels that run through the whole layout
- Asymmetric 12-column grids, ragged-right composition, full-bleed imagery
- Structurally different from Concept I: a fullscreen overlay menu with hover
  image previews, an editorial index of disciplines, alternating sticky
  feature panels, and horizontal snap-scroll rails for faculty and gallery

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion ·
lucide-react · next/font (Google)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # eslint
npm run typecheck
```

## Structure

```
app/         layout, page, global CSS, favicon, OG image, robots, sitemap
components/  primitives (Nav, Cta, Frame, Marker, Rail, FeaturePanel, Reveal…)
sections/    one file per page section, composed in app/page.tsx
data/        site.ts   — all academy copy (single source of truth)
             nav.ts    — this concept's navigation
             images.ts — typed asset manifest
lib/         utils + shared motion variants
```

## A note on the type scale

Syne ExtraBold in uppercase is unusually wide (~1.1–1.3em per character), and
every display line is clipped by an `overflow-hidden` wrapper for its reveal —
so type too large for its column is silently cut off rather than wrapped. The
`mega` / `giant` / `huge` sizes in `tailwind.config.ts` are therefore measured
ceilings, each checked against the widest word it has to carry in the narrowest
column it appears in, at 1920px (where the shell stops growing but `vw` does
not) down to 375px. Changing a heading to a longer word may need the matching
clamp revisited.

## Content

Every factual statement — history, founder biography, faculty biographies,
course structure, ISTD examination details, addresses, phone numbers — is taken
from the academy's existing website and lives in [`data/site.ts`](data/site.ts).

Nothing is invented. Where the academy has not published information (events,
testimonials, faculty portraits, gallery archive), the design shows explicit
`[Add …]` placeholders rather than fabricated content.

## Images

Photography is Creative Commons licensed imagery of Indian classical dance,
Hindustani music and yoga, sourced from Wikimedia Commons, re-encoded to WebP
and served over a CDN.

**These are placeholders.** Every image is registered in
[`data/images.ts`](data/images.ts) with its dimensions, alt text and blur
placeholder. To swap in approved academy photography, change `CDN_BASE` or
replace individual `src` values with local `/images/…` paths — no component
needs to be touched.

## Accessibility

Semantic landmarks and heading order, skip link, visible focus rings, keyboard
operable overlay menu and gallery lightbox (Escape / arrow keys, focus trapping
and restoration), native scroll rails with button controls as progressive
enhancement, descriptive alt text, and full `prefers-reduced-motion` support.

The discipline index uses hover to swap a large preview image on pointer
devices; touch and small screens get a per-row thumbnail instead, so nothing
depends on hover being available.

## Notes / limitations

- The enquiry form has no backend. It validates client-side and then opens the
  visitor's mail client pre-addressed to `contact@taraanaacademy.in`. Swap the
  submit handler for a POST to a real endpoint when one exists.
- The Google-hosted fonts are fetched at build time.
