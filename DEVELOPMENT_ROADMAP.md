# Development Roadmap

Ten-phase roadmap for building **Raina George's** personal portfolio website.

---

## Phase 1 — Foundation and Architecture _(Completed)_

- Audit workspace, dependencies, and configuration; initialize Git tracking.
- Establish Next.js App Router, strict TypeScript, Tailwind CSS v4, ESLint, and Prettier.
- Define semantic CSS design tokens (colour palette, fluid typography, spacing, containers, borders, breakpoints, motion durations/easings).
- Configure optimized editorial font loading (`Cormorant Garamond`, `DM Sans`, `JetBrains Mono`).
- Implement accessible global styles, reduced-motion support, root layout, and temporary development placeholder page.
- Document architecture, design system, and missing original asset requirements.

## Phase 2 — Opening Handwritten Signature Splash Screen _(Current — Completed)_

- Process original handwritten signature (`public/branding/signature-original.png.jpeg`) into clean transparent white PNG (`public/branding/signature-white.png`) and grouped centerline SVG (`public/branding/signature.svg`: capital **R**, **George**, and underline).
- Build `SignatureSplash`, `SignatureAnimation`, and `useSplashScreen` with GSAP stroke-dashoffset choreography (`0.0s – 4.0s`) on `#080808` / `#FFFFFF`.
- Implement session-scoped playback (`sessionStorage`), pre-hydration flash guard, `prefers-reduced-motion` support, `Skip` / `Escape` accessibility, fail-safe unmount, and dev-only replay (`?splash=1` / `Replay splash`).

## Phase 3 — Global Navigation, Layout Chrome & Editorial Grid

- Design and build the persistent editorial header, minimal navigation, and footer in `src/components/layout/`.
- Implement responsive skip-to-content flow, active-route indicators, and keyboard-accessible mobile drawer/navigation.
- Establish subtle grid rhythm and section cadence components.

## Phase 4 — Split-Portrait Interactive Hero

- Integrate original designer and developer portrait assets (`public/images/portrait/`).
- Build the signature split-portrait hero inspired by dual-discipline identity (`Designer × Developer`), with responsive pointer/keyboard interaction and editorial typography.
- Gracefully adapt the split interaction on touch and narrow mobile viewports.

## Phase 5 — About, Philosophy & Craft Narrative

- Craft the editorial story section centered on _"Building things that matter."_
- Highlight the intersection of full-stack engineering, UI/UX design thinking, and creative technology with restrained accent usage.

## Phase 6 — Selected Works & Case Study Pages

- Model structured project data in `src/data/` and `src/types/`.
- Build curated project showcase and dedicated dynamic case study routes (`/work/[slug]`) detailing problem, design process, technical architecture, and outcomes.

## Phase 7 — Creative Coding Playground & 3D Elements

- Dynamically load React Three Fiber / Three.js (`src/components/three/`) only where needed so core routes remain fast.
- Build interactive creative-development studies and shaders with WebGL fallbacks and `prefers-reduced-motion` safeguards.

## Phase 8 — Experience, Capabilities & Resume Integration

- Present technical capabilities, design/engineering workflow, and background cleanly without generic skill-bar clichés.
- Wire downloadable resume/CV support (`public/documents/raina-george-resume.pdf`).

## Phase 9 — Contact Experience & Motion Polish

- Build a clean, accessible contact section and interactive links with clear feedback states.
- Refine cross-section transitions using Motion and GSAP while honoring compositor-friendly properties and reduced-motion preferences.

## Phase 10 — Final QA, Accessibility, Performance & Deployment

- Run comprehensive keyboard, screen-reader, and contrast audits (WCAG AA+).
- Optimize Core Web Vitals (LCP, INP, CLS), metadata, Open Graph assets, `sitemap.xml`, and `robots.txt`.
- Perform cross-browser/device verification and deploy production release.
