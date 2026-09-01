# Sanket Padule — QA Engineer & AI Testing Specialist

A premium, cinematic personal portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **GSAP**.

## Highlights

- **Cinematic loader** — animated 0→100% counter with a curtain reveal that hands off to the hero intro.
- **Lenis smooth scrolling** — Apple-style inertia scrolling, wired into GSAP ScrollTrigger and all anchor links.
- **Hero** — clip-reveal headline, pointer-tilting "3D orb", multi-layer **mouse parallax** (`data-pl`), floating QA glass chips, and scroll-linked parallax depth.
- **Custom cursor** — blend-mode dot + trailing ring that scales on hover and shows contextual labels via `data-cursor-label` (auto-disabled on touch devices).
- **Scroll progress** — thin glowing bar at the top scrubbed to page position.
- **Chapter navigation** — fixed storytelling indicator (01–06) that lights up as sections enter the viewport.
- **Mouse spotlight** — an ambient radial glow that follows the pointer.
- **Magnetic buttons** — CTAs physically attract toward the pointer.
- **Scroll storytelling** — section reveals with clip-mask title lifts, ghost section numbers, and parallax across sections.
- **Journey timeline** — a dedicated animated timeline (scroll-drawn spine, popping icon nodes) that tells the story of Sanket's QA journey.
- **Generative project covers** — each card renders a unique abstract cover from a seed using pure CSS/SVG noise (zero image assets).
- **Motion-aware** — every effect respects `prefers-reduced-motion`.

## Stack

| Tool | Purpose |
| --- | --- |
| Vite | Dev server & bundler |
| React 19 + TypeScript | UI |
| Tailwind CSS v4 (`@tailwindcss/vite`) | Design system & tokens |
| GSAP + ScrollTrigger | Animation & scroll choreography |
| Lenis | Apple-style inertia smooth scrolling |

## Commands

```bash
npm install     # install dependencies
npm run dev     # start dev server
npm run build   # typecheck + production build
npm run lint    # oxlint
npm run preview # preview the production build
```

## Structure

```
src/
  components/
    layout/    Navbar, MobileMenu, Footer
    sections/  Hero, About, Skills, Journey, Experience, Projects, Contact
    ui/        Cursor, Loader, Background, Button, SectionHeading, ScrollHint,
               ScrollProgress, ChapterNav, Spotlight
  data/        profile, skills, journey, experience, projects (edit to make it yours)
  hooks/       useReveal, useParallax, useCursor, useMagnetic, useSmoothScroll
  lib/         gsap registration & presets, lenis singleton
  ```

## Make it yours

All content lives in `src/data/` — swap the name, bio, links, skills, journey,
experience, and projects there without touching component code. Contact details
live in `src/data/profile.ts` (LinkedIn + email are the primary CTAs).