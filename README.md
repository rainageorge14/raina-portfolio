# Raina George — Portfolio

Personal developer and designer portfolio for **Raina George** — aspiring full-stack developer with a strong interest in UI/UX design and creative development.

> **Philosophy:** _Building things that matter._

## Current Development Phase

**Phase 3 — Artistic Designer × Developer Homepage** (Active)

Phase 3 delivers the editorial homepage featuring the `RG.` serif monogram navigation bar, accessible native-dialog mobile menu, finalized static split-portrait hero (`public/images/portrait/hero-portrait.webp` on `#F5EFE7` warm ivory), dual-discipline typography (`designer.` × `<coder/>`) with understated decorative accents and gentle parallax, splash-coordinated entrance choreography, and minimal below-the-fold anchor placeholders.

See [`DEVELOPMENT_ROADMAP.md`](./DEVELOPMENT_ROADMAP.md) for the full 10-phase plan.

## Technology Stack

- **Framework:** Next.js `16.5.0` (App Router) & React `19.3.1`
- **Language:** TypeScript (`~6.0.3`) with `strict` mode enabled
- **Styling:** Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + semantic CSS design tokens
- **Fonts (`next/font/google`):** Cormorant Garamond (editorial display), DM Sans (UI & body), JetBrains Mono (technical metadata)
- **Animation (installed for upcoming phases):** GSAP (`3.15.1`), `@gsap/react`, Motion (`14.14.0`)
- **3D / WebGL (installed for upcoming phases):** Three.js (`0.187.0`), `@react-three/fiber`, `@react-three/drei`
- **Icons & Utilities:** `lucide-react`, `clsx`, `tailwind-merge`
- **Tooling:** ESLint (`eslint-config-next`), Prettier (`prettier-plugin-tailwindcss`)

## Local Development

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Run ESLint
npm run lint

# Run TypeScript type checking
npm run typecheck

# Check Prettier formatting
npm run format:check

# Create production build
npm run build
```

## Folder Structure

```text
raina-portfolio/
├── public/
│   ├── branding/               # Original handwritten signature & brand marks
│   ├── documents/              # Resume / CV PDFs
│   └── images/
│       ├── playground/         # Creative coding experiment previews
│       ├── portrait/           # Original designer & developer split-portrait photos
│       └── projects/           # Case study thumbnails and media
├── src/
│   ├── app/                    # Next.js App Router routes, layout, metadata
│   ├── components/
│   │   ├── animations/         # GSAP & Motion choreography components (Phase 2+)
│   │   ├── layout/             # Header, navigation, footer, grid chrome (Phase 3+)
│   │   ├── sections/           # Page sections (Phase 4+)
│   │   ├── three/              # React Three Fiber scenes & shaders (Phase 7+)
│   │   └── ui/                 # Reusable accessible UI primitives
│   ├── data/                   # Typed portfolio data & asset manifest
│   ├── hooks/                  # Reusable React hooks
│   ├── lib/                    # Shared utilities (cn, helpers)
│   ├── styles/                 # CSS design tokens & global foundation styles
│   └── types/                  # Shared TypeScript interfaces
├── DEVELOPMENT_ROADMAP.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Design Direction

- **Tone:** Artistic, editorial, interactive, minimal, expressive, and technically polished.
- **Primary Theme (Homepage & Editorial Canvas):** Warm Ivory (`#F5EFE7`) paired with Charcoal (`#222222`) and readable muted neutrals (`#77736D` / `#5E5A54`).
- **Splash Screen Theme:** Near Black (`#080808`) and Pure White (`#FFFFFF`).
- **Restrained Accents:** Coral (`#E47765`), Mustard (`#E9B44D`), Muted Teal (`#6B9990`), Dusty Pink (`#DF8B80`), applied sparingly and intentionally.
- **Accessibility:** Native semantic landmarks, `:focus-visible` outlines, WCAG-compliant text contrast, zoom-friendly `rem`/`clamp()` typography, and `prefers-reduced-motion` support.

## Asset Requirements (Missing / Pending Original Assets)

Original photography and handwritten vector artwork are not generated or substituted. Supply the following files in later phases:

| Asset                       | Expected Location                                       | Purpose                                                                                                          |
| --------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Handwritten signature SVG   | `public/branding/signature.svg` _(present)_             | Phase 2 black-and-white splash screen stroke animation (capital **R** integrated with **George** and underline). |
| Handwritten signature PNG   | `public/branding/signature-white.png` _(present)_       | High-resolution transparent white raster signature processed from `signature-original.png.jpeg`.                 |
| Split portrait hero         | `public/images/portrait/hero-portrait.webp` _(present)_ | Finalized 1448×1086 lossless WebP split portrait (artistic left / monochrome right).                             |
| Project case study visuals  | `public/images/projects/<slug>-cover.webp`              | Selected works & project detail pages.                                                                           |
| Playground experiment media | `public/images/playground/<slug>.webp`                  | Creative coding thumbnails/fallbacks.                                                                            |
| Resume / CV                 | `public/documents/resume.pdf`                           | Downloadable resume linked from the navigation bar (currently disabled/coming soon).                             |
