# Tarvico Inc. — Official Website

The corporate site for Tarvico Inc., built around the **Keystone** identity: the Tarvico chevron rendered as a live, light-carrying object, set in a dark cinematic stage with editorial reading chapters.

Read `CONTEXT.md` before changing anything.

## Stack

- **Next.js 14** (App Router), static export to `out/`
- **TypeScript**, Tailwind 3.4, and the Keystone design system in `app/globals.css`
- **Keystone engine** (`lib/keystone/engine.js`): dependency-free WebGL2 raymarcher, loaded after page load, with an SVG poster that is always present
- **Native motion**: CSS, IntersectionObserver, one scroll loop and the View Transitions API (`components/motion/MotionRuntime.tsx`). No animation library is imported
- **Fonts** via `next/font`: Big Shoulders, Schibsted Grotesk, Anybody, Newsreader (TARVICO Signature, all SIL OFL 1.1)
- **Cloudflare Pages** hosting, with a Pages Function for the contact form

## Routes

| Route | Composition |
|-------|-------------|
| `/` | Keystone object hero (scroll dolly), thesis, ventures, ecosystem, vision, company |
| `/products` | Product index over the Keystone aperture |
| `/vytre`, `/maeyen` | Product chapters: problem, capabilities, roadmap |
| `/portfolio` | Maturity ledger, ecosystem lattice, long-term concepts |
| `/about` | Mission, leadership, timeline, structure, FAQ |
| `/vision`, `/founder` | Meridian horizon chapters; the full founder letter |
| `/investors` | Evidence-first investor relations |
| `/careers`, `/newsroom`, `/contact` | Values reel, dated news, contact channels and form |
| `/engineering`, `/research` | Spec sheet and research index |
| `/legal`, `/privacy`, `/terms` | Legal documents with a sticky table of contents |

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to out/
npm run preview      # Cloudflare Pages emulation of out/
```

Tests run from the repository root:

```bash
node --test tests/*.test.mjs
```

## Principles

- Content is in the HTML. Motion and WebGL only enhance it, and everything stays readable without JavaScript.
- `prefers-reduced-motion` is honoured everywhere. The Keystone renders a single still frame.
- Venture maturity comes only from `lib/businesses.ts`. Concepts stay labelled as concepts.
- Deployment to production requires explicit authorization.
