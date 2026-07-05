# CommerceOS — Landing Page

A premium, dark-theme, AI-native SaaS landing page built with React 19, Vite,
TypeScript, Tailwind CSS, Framer Motion, and Three.js (via React Three Fiber).

## What's included

- **Hero** — animated typography, typing effect, live stat counters, and a
  signature Three.js "neural brain" scene that reacts subtly to the cursor.
- **About** — company positioning and pillars.
- **Features** — the six core CommerceOS capabilities, in glass cards.
- **Dashboard Preview** — an animated sample dashboard (charts, KPIs, an
  orders table) built with pure CSS/Framer Motion — no chart library needed.
- **Pricing** — three-tier pricing with a highlighted plan.
- **Header / Footer** — sticky glass header with animated logo, full footer
  with sitemap-style link columns.
- **Extras** — preloader, custom cursor (desktop only), back-to-top button,
  Lenis smooth scrolling, full SEO meta/OG/Twitter tags, JSON-LD Organization
  schema, `robots.txt`, `sitemap.xml`, `manifest.json`.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Production build:

```bash
npm run build
npm run preview
```

This project is Vercel-ready out of the box — just import the repo into
Vercel with the default Vite framework preset.

## About the media assets

I can't generate real video, image, or 3D model files — only code. So every
background in this build is **fully generative**: CSS gradients, animated
grids, and a real-time Three.js scene, with zero external media dependencies.
Nothing is broken or missing; it's designed to look complete as-is.

The original brief called for 4K/8K video backgrounds, GIFs, and custom 3D
models. The folders are already scaffolded and wired for you to drop files
into whenever you have them:

```
public/assets/videos/   → hero.mp4, about.mp4, etc.
public/assets/gif/      → ai.gif, particles.gif, etc.
public/assets/images/   → product shots, OG image, favicons
public/assets/icons/    → custom icon set (currently using react-icons)
public/assets/fonts/    → self-hosted fonts (currently loaded from Google Fonts)
public/assets/models/   → .glb/.gltf 3D models for @react-three/drei's useGLTF
public/assets/lottie/   → Lottie JSON animations
```

Once you add real videos, swap the relevant CSS background layer in a
section (e.g. `Hero.tsx`) for a `<video autoPlay muted loop playsInline>`
element pointing at `/assets/videos/hero.mp4`. Keep clips under ~8–10MB and
compressed as H.264 MP4 for good Vercel performance — for anything larger,
serve from a CDN (Cloudflare R2, Bunny, Firebase Storage) rather than
committing large binaries to the repo.

## What's *not* in this build yet

This delivery is the **landing page only**, per your last instruction. The
original brief also described a much larger product (dashboard app, blog,
careers, full legal suite, i18n, command menu, etc.) — happy to build any of
those next as focused follow-ups so each one gets real attention rather than
being a thin stub.

## Project structure

```
src/
  components/
    layout/     → Header, Footer, Preloader, CustomCursor, BackToTop
    three/      → NeuralBrain (R3F scene)
    ui/         → GlassCard, MagneticButton, StatCounter, TypingText
    sections/   → Hero, About, Features, DashboardPreview, Pricing
  data/         → features.ts, pricing.ts
  hooks/        → useLenis, useMousePosition
  index.css     → design tokens, glass utilities, noise texture
App.tsx
main.tsx
```

## Contact

Director — Daksh Malik · Daksh070124@gmail.com
