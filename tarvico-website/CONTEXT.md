# CONTEXT.md — Tarvico Website

Read this file at the start of every session before touching any code.

---

## Project Identity

| Field | Value |
|---|---|
| Project | Tarvico Website |
| Owner | Tarvico Inc. — Jeff Hon (Founder & CEO) |
| Status | Pre-launch |
| Purpose | Primary public presence — capital-facing, brand-defining artifact |

Tarvico is a private AI holding company that builds and incubates AI-native companies across workforce infrastructure, developer tools, and creative software. The website must read as premium, precise, and intentional at every detail level. There are no clients; this is internal product work.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14.2 (App Router), static export (`output: 'export'`) |
| Language | TypeScript 5 (`allowJs` for the Keystone engine module) |
| Styling | Keystone design system in `app/globals.css` (tokens + `k-*` classes); Tailwind 3.4 utilities available |
| Motion | Native: CSS transitions, IntersectionObserver, one rAF scroll loop, View Transitions API. No animation library (framer-motion was removed after the motion system was complete) |
| 3D / signature | `lib/keystone/engine.js`: dependency-free WebGL2 SDF raymarcher, lazy-loaded after `load` + idle |
| Fonts (next/font, local variable files, all SIL OFL) | TARVICO Signature, four roles: Big Shoulders (architecture: display titles and venture names, capitals), Schibsted Grotesk (statement: body and headings), Anybody (register: labels, maturity, figures, width axis) are preloaded on every page. Newsreader (editorial serif) is preloaded only on `/vision`, `/newsroom` (italic) and `/founder` (both faces, see `lib/fonts*.ts`); elsewhere it switches on after load (`html.fonts-late`). Roles, scale and motion live in `app/signature.css` |
| Backend | Cloudflare Pages Function `functions/api/contact.js` (contact form via Resend) |
| Cloud / Deployment | Cloudflare Pages (`wrangler.toml` at repo root, output `tarvico-website/out`) |
| Tests | `node --test tests/*.test.mjs` from the repo root |

---

## Key Paths

```
tarvico-website/
├── app/
│   ├── layout.tsx              Root layout: metadata, fonts, appearance + motion bootstraps, Nav, Footer, MotionRuntime
│   ├── globals.css             Keystone design system: tokens, type, header, hero, motion, shared + per-route compositions
│   ├── home.css                Homepage-only compositions (imported by app/page.tsx)
│   ├── demo.css                ProductDemo styles (imported by components/ProductDemo.tsx)
│   ├── page.tsx                Home: Keystone object hero, thesis, ventures, ecosystem, vision, company
│   ├── <route>/page.tsx        20 further routes, each with its own composition (metadata lives in <route>/layout.tsx)
│   └── not-found.tsx           404 ("Outside the frame.")
├── components/
│   ├── Nav.tsx, Footer.tsx     Header (stage glass, hide on scroll, full-screen mobile menu); footer finale scene
│   ├── Masthead.tsx            Route hero: layouts left | center | split | index; heights tall | mid | short
│   ├── keystone/               KeystoneMark (SVG mark), KeystoneStage (WebGL + poster), LatticeField (canvas 2D)
│   ├── motion/MotionRuntime.tsx  Reveal/iris/draw observer, scroll-linked --p, header state, magnetic, view transitions
│   ├── ui/index.tsx            Lines, Illuminate, Reveal, Button, ArrowLink, Eyebrow, Chapter, SectionHead, Maturity*
│   ├── Venture, EcosystemLattice, Roadmap, Quote, LegalDocument, ContactForm, ProductDemo
├── lib/
│   ├── keystone/engine.js      createKeystone(canvas, opts) → { setScroll, setFrame, setTheme, scale, destroy } | null
│   ├── motion.ts               motionBootstrap (inline, sets html.js-motion)
│   ├── appearance.ts           Theme bootstrap (dark default; saved "light" honoured)
│   └── businesses.ts           Single source of truth for ventures, maturity and provenance
├── public/keystone/renders/    Static Keystone stills (WebP 800/1600) for posters and fallbacks
└── next.config.mjs             output: 'export', images.unoptimized: true
```

---

## Design System: Keystone

Approved direction: **Keystone** (Direction A), with Lattice maturity glyphs and 60° geometry, and Meridian editorial pacing.

### Environments
- `.k-stage`: always dark, cinematic (heroes, ventures, finale). `--bg #070707`, `--text #ece8df`.
- `.k-read`: reading surface that follows the theme. Dark by default, paper (`#f4f2ed`) when the visitor chooses light.

### Tokens (never hardcode outside these)
- Gold `--gold #c9a447`, `--gold-hi #e3c479`, `--gold-ink` (contrast-safe gold for text per environment)
- Type scale `--t-display` … `--t-lede`; spacing `--gutter`, `--band`, `--wrap`; `--header-h` 72px (64px < 1024px)
- Motion `--ease-arrive`, `--ease-shift`, `--ease-press`; `--d-quick`, `--d-base`, `--d-slow`, `--d-scene`; `--stagger`

### Motion signatures (data attributes, handled by MotionRuntime)
| Attribute | Effect |
|---|---|
| `Lines` (CSS only) | Masked line rise for hero titles; visible without JS |
| `data-reveal` | Fade + rise on entry |
| `data-iris` | Children open through a triangular aperture (observe the container, clip the children) |
| `data-draw` | `.k-draw` paths with `pathLength=1` stroke-draw on entry |
| `data-illuminate` | Words brighten with scroll (`--p`, `--wi`) |
| `data-dolly` | Scroll-linked image push (`--p`) |

Content is never hidden behind JavaScript: hidden states apply only under `html.js-motion`, and a 2.5 s CSS failsafe reveals everything if the runtime never starts. Reduced motion drops durations to 1 ms and the Keystone renders one still frame.

### Maturity glyphs
Solid = operating, half = public beta, outline = in development, dotted = concept. Use `MaturityTag`/`MaturityGlyph`; tiers come from `lib/businesses.ts`.

---

## Portfolio Companies

`lib/businesses.ts` is the single source of truth (names, pillar, maturity, visibility, provenance). Never restate maturity elsewhere by hand and never upgrade a stage without a verified source. Concepts (Lagos AI campus, Vytreon V7) must stay labelled as concepts.

---

## Brand Voice

**Use:** precise, declarative, institutional, understated, capital-aware.
**Avoid:** startup clichés ("revolutionize", "disrupt", "game-changing", "leverage", "synergy"), exclamation marks, second-person pushiness ("You'll love…"), vague superlatives.

Tone benchmarks: Berkshire Hathaway shareholder letters + YC essays + premium fund prospectuses.
Copy reads like it was written once and never needs to change.

---

## Critical Conventions

- Tokens only: `var(--gold)`, `var(--text)`, etc. Compose with `k-*` classes before adding new CSS
- Server components by default. Client components are limited to Nav, MotionRuntime, KeystoneStage, LatticeField, ContactForm, ProductDemo and ResponsiveImagePreload (the theme toggle lives in Nav)
- Route metadata lives in `app/<route>/layout.tsx`; pages stay server components
- Contact form posts to `/api/contact` and shows success only when `data.success === true`; keep that contract
- The Keystone engine must stay dependency-free, lazy-loaded, and must decline software renderers, Save-Data and low-memory devices (the SVG poster stays)
- Every hero must keep its `h1` id (`page-title`) and real text in the HTML

---

## Environment Variables

> Names only, never values.

```
RESEND_API_KEY
FROM_EMAIL
TO_EMAIL
ANTHROPIC_API_KEY
```

---

## Do NOT

- Hide essential content behind JavaScript or make it depend on WebGL
- Import an animation library without measured need
- Introduce colors, easings or durations outside the tokens
- Add fonts beyond Big Shoulders, Schibsted Grotesk, Anybody and Newsreader, or set new text in a face that is not preloaded above the fold (a font discovered only through CSS delays first paint)
- Set anything but architectural titles and names in capitals, or track labels out in uppercase: labels are sentence case in the register face
- Vary a venture name's size or weight by its maturity; the stage label's width carries the stage
- Invent achievements, metrics, partnerships, financials or maturity
- Use `position: fixed` except for the header, mobile menu and skip link
- Put `content-visibility` on a `display: contents` element (the font wrappers in the `vision`, `founder` and `newsroom` layouts). Chrome then paints nothing inside it after a client-side navigation. The render-budget rule in `globals.css` targets `section`/`article` only
- Give two landmarks the same accessible name (axe `landmark-unique`), or put anything but `dt`/`dd` groups inside a `<dl>`
- Wire up new backends or cloud SDKs without explicit instruction
- Push, merge or deploy without explicit authorization

---
- Do NOT recolour, crop, redraw, filter, animate or put a shader on the NVIDIA Inception badge, and do not describe the membership as an investment, endorsement, certification or partnership. Use `components/InceptionBadge.tsx` only.
- Do NOT add a route-level `localFont` for a Newsreader face that the root `serif` declaration also serves on that page. Next emits the preloaded and non-preloaded declarations as separate files, so the face downloads twice. Scope the page's serif to the route family instead (`.k-serif-scope`, `.k-serif-italic-scope`).

## Session Workflow

Every session follows this order:

1. Read `CONTEXT.md` (this file)
2. Read the relevant page or component file(s)
3. State a plan in plain language — what changes, what stays the same
4. Wait for approval before writing any code
5. Make the change, then summarize what was done in one sentence

Never skip step 3. Never write code before step 4.

---

## Known Deferred Items (Post-Launch)

- [ ] Real contact form backend (Resend email delivery via RESEND_API_KEY)
- [ ] Newsroom articles — real content
- [ ] Careers — actual application flow or external ATS link
- [ ] Analytics integration
- [ ] Domain + deployment configuration (Cloudflare Pages project)
- [ ] OG image finalization (social share preview)
- [ ] Favicon / app icon audit

---

## Backlog

### Done
- [x] Homepage (hero, portfolio grid, philosophy, founder quote, CTA)
- [x] About page (timeline, leadership, corporate structure)
- [x] Portfolio page (Vytre flagship + incubation grid + Urs79)
- [x] Investors page (market stats, thesis cards, governance)
- [x] Vision page (founder letter)
- [x] Careers page (culture values + job listings)
- [x] Newsroom page (featured story + news grid)
- [x] Contact page (4 channels + form)
- [x] Legal / Privacy / Terms pages
- [x] Nav (fixed, scroll-aware, mobile hamburger)
- [x] Footer (4-column, dynamic year)
- [x] UI component library (Button, SectionLabel, PageHero, Divider, FadeUp, AnimatedBar, AnimatedNumber)
- [x] Design tokens (CSS custom properties + Tailwind extensions)
- [x] Manifest, robots.ts, sitemap.ts, opengraph-image.tsx
- [x] Google Search Console verification meta tag
- [x] Social media handles (Facebook, Instagram, TikTok, X @tarvicoinc)
- [x] CONTEXT.md

### Pending
- [ ] Real contact form backend (Resend)
- [ ] Newsroom articles (real content)
- [ ] Careers — application flow or external link
- [ ] Analytics integration
- [ ] Domain + deployment configuration
- [ ] OG image (social share preview)
- [ ] Favicon / app icon

---

## Last Updated

2026-12-08: TARVICO Signature typography and editorial system (fonts, roles, chapter running heads, status and investor registers, type motion incl. `[data-exit]`).
2026-12-07: Keystone redesign. Replaced stack, paths, design system, conventions and Do NOT sections. NVIDIA Inception membership (PR #85) kept in the new design: homepage `#ecosystem` section, footer link on every route except `/`, About timeline and ecosystem section, Legal clause (see `docs/brand/nvidia-inception-membership.md`). Each Fraunces face is downloaded once per page (route font scope).
