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

## Phase 2 — Opening Handwritten Signature Splash Screen _(Completed)_

- Process original handwritten signature (`public/branding/signature-original.png.jpeg`) into clean transparent white PNG (`public/branding/signature-white.png`) and grouped centerline SVG (`public/branding/signature.svg`: capital **R**, **George**, and underline).
- Build `SignatureSplash`, `SignatureAnimation`, and `useSplashScreen` with GSAP stroke-dashoffset choreography (`0.0s – 4.0s`) on `#080808` / `#FFFFFF`.
- Implement session-scoped playback (`sessionStorage`), pre-hydration flash guard, `prefers-reduced-motion` support, `Skip` / `Escape` accessibility, fail-safe unmount, and dev-only replay (`?splash=1` / `Replay splash`).

## Phase 3 — Artistic Designer × Developer Homepage _(Current — Completed)_

- Convert `hero-portrait.webp.png` losslessly (`1448×1086`) to `public/images/portrait/hero-portrait.webp` and align `--palette-warm-ivory` to its sampled `#F5EFE7` backdrop so brushstrokes blend seamlessly without borders while keeping the portrait static and undistorted.
- Centralize navigation, verified social destinations (`GitHub`), and `Resume` status in `src/data/navigation.ts`; build `Navbar` with editorial `RG.` `BrandMonogram` (preserving the Phase 2 handwritten signature in the splash screen) and accessible native `<dialog>` `MobileNavigation`.
- Build three-part `HeroSection` (`HI, I'M RAINA GEORGE`, `designer.` / `HeroPortrait` / `<coder/>`), subtle decorative marks with gentle GSAP parallax, text emphasis, animated `EXPLORE MY WORK` scroll cue, splash-coordinated `HeroEntrance`, and minimal below-the-fold anchor placeholders (`#work`, `#about`, `#playground`, `#contact`).

## Phase 4 — About, Philosophy & Craft Narrative

- Craft the editorial story section centered on _"Building things that matter."_
- Highlight the intersection of full-stack engineering, UI/UX design thinking, and creative technology with restrained accent usage.

## Phase 5 — Selected Works & Case Study Pages

- Model structured project data in `src/data/` and `src/types/`.
- Build curated project showcase and dedicated dynamic case study routes (`/work/[slug]`) detailing problem, design process, technical architecture, and outcomes.

## Phase 6 — Creative Coding Playground & 3D Elements

- Dynamically load React Three Fiber / Three.js (`src/components/three/`) only where needed so core routes remain fast.
- Build interactive creative-development studies and shaders with WebGL fallbacks and `prefers-reduced-motion` safeguards.

## Phase 7 — Experience, Capabilities & Resume Integration

- Present technical capabilities, design/engineering workflow, and background cleanly without generic skill-bar clichés.
- Wire downloadable resume/CV support (`public/documents/resume.pdf`) and verified social links.

## Phase 8 — Contact Experience & Motion Polish

- Build a clean, accessible contact section and interactive links with clear feedback states.
- Refine cross-section transitions using Motion and GSAP while honoring compositor-friendly properties and reduced-motion preferences.

## Phase 9 — SEO, Open Graph & Layered Portrait Enhancements

- Add dynamic Open Graph metadata, `sitemap.xml`, and `robots.txt`.
- Support optional multi-layer portrait enhancements if separate foreground/background assets are supplied.

## Phase 10 — Final QA, Accessibility, Performance & Deployment

- Run comprehensive keyboard, screen-reader, and contrast audits (WCAG AA+).
- Optimize Core Web Vitals (LCP, INP, CLS), metadata, Open Graph assets, `sitemap.xml`, and `robots.txt`.
- Perform cross-browser/device verification and deploy production release.
