// ------------------------------------------------------------------
// PROJECTS / WORK
// An asymmetric layout: two top cards (Matrix, Hotel365) then a larger,
// centered, "Currently Building" featured card (Wardyn). Each card is a
// pure-CSS generative cover (gradients + seeded shapes, zero image
// assets). GSAP drives scroll reveals with the featured card revealed
// last with a scale + glow.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { projects } from '../../data/projects'
import { useMagnetic } from '../../hooks/useMagnetic'
import SectionHeading from '../ui/SectionHeading'
import type { Project } from '../../data/projects'

// Split the two top cards from the featured (large) card.
const topProjects = projects.filter((p) => !p.featured)
const featured = projects.find((p) => p.featured)

// Pseudo-random position for cover shapes from a seed (deterministic).
function seededShift(seed: number, n: number) {
  const f = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453
  return (f - Math.floor(f) - 0.5) * 2 // in [-1, 1]
}

// Renders the abstract cover tile for a project.
function Cover({ project }: { project: Project }) {
  const shapes = Array.from({ length: 5 }, (_, i) => ({
    x: seededShift(project.seed, i) * 40,
    y: seededShift(project.seed + 9, i) * 40,
    size: 30 + seededShift(project.seed + 21, i) * 60,
    rotate: seededShift(project.seed + 33, i) * 60,
  }))

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        background: project.gradient,
        aspectRatio: project.featured ? '16/7' : '4/3',
      }}
    >
      {/* Base texture (SVG noise for grain) */}
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'120\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Deterministic floating shapes */}
      {shapes.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-2xl border border-white/30"
          style={{
            left: `calc(50% + ${s.x}%)`,
            top: `calc(50% + ${s.y}%)`,
            width: s.size,
            height: s.size,
            transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(2px)',
          }}
        />
      ))}

      {/* Central monogram */}
      <span className="absolute bottom-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-ink/70 font-display text-lg font-medium text-cream backdrop-blur">
        {project.title.charAt(0)}
      </span>

      {/* Year pill */}
      <span className="absolute top-4 right-4 rounded-full bg-ink/60 px-3 py-1 font-mono text-xs text-cream backdrop-blur">
        {project.year}
      </span>
    </div>
  )
}

// A single (non-featured) project card.
function ProjectCard({ project }: { project: Project }) {
  const arrowRef = useMagnetic<HTMLAnchorElement>(0.2)

  return (
    <a
      ref={arrowRef}
      href={project.url}
      data-cursor-label="Open"
      className="group relative block h-full overflow-hidden rounded-2xl glass transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 hover:shadow-[0_30px_60px_-20px_rgba(245,181,68,0.25)]"
    >
      <Cover project={project} />
      <div className="flex flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs tracking-widest text-accent uppercase">
            {project.category}
          </span>
          <span className="inline-block text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </div>

        <h3 className="font-display text-2xl text-cream transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fog">
          {project.description}
        </p>

        {/* Outcome — metric-driven result */}
        <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
          <span aria-hidden="true">▲</span>
          {project.outcome}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-mist"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}

// The larger, centered, highlighted featured card (Wardyn).
function FeaturedCard({ project }: { project: Project }) {
  const arrowRef = useMagnetic<HTMLAnchorElement>(0.3)

  return (
    <a
      ref={arrowRef}
      href={project.url}
      data-cursor-label="Open"
      className="group relative block h-full overflow-hidden rounded-2xl border border-accent/25 transition-all duration-500 hover:-translate-y-2"
      style={{
        // Soft ambient glow + hover-intensified glow for a "hero" feel.
        boxShadow:
          '0 0 40px -12px rgba(245,181,68,0.35), 0 30px 60px -30px rgba(138,99,255,0.4)',
      }}
    >
      {/* Pulsing glow behind the featured card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(135deg, #f5b54455, #8a63ff55)',
          filter: 'blur(32px)',
        }}
      />

      <Cover project={project} />

      <div className="p-7 md:p-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-widest text-accent uppercase">
            {project.category}
          </span>
          {/* "Currently Building" badge with pulse */}
          {project.badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-3 py-1 font-mono text-[11px] tracking-wide text-accent uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {project.badge}
            </span>
          )}
        </div>

        <h3 className="font-display text-3xl text-cream transition-colors duration-300 group-hover:text-accent md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-fog">
          {project.description}
        </p>

        {/* Outcome */}
        <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 font-mono text-xs text-accent">
          <span aria-hidden="true">▲</span>
          {project.outcome}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-accent/30 px-3 py-1 font-mono text-xs text-mist"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}

export default function Projects() {
  const rootRef = useRef<HTMLElement | null>(null)

  // Scroll-driven reveals: top cards stagger in, then the featured card
  // reveals last with a subtle scale-up + glow fade for emphasis.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { autoAlpha: 0, y: 60 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.proj-top', start: 'top 82%', once: true },
        },
      )

      // Featured card: delayed + scale + glow.
      if (featured) {
        gsap.fromTo(
          '.proj-featured-wrap',
          { autoAlpha: 0, y: 80, scale: 0.94 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: '.proj-featured-wrap', start: 'top 85%', once: true },
          },
        )
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={rootRef} className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Selected Work"
          title={
            <>
              Projects I've
              <br />
              <span className="text-gradient">stress-tested, hard.</span>
            </>
          }
          description="Where the bugs were found early — and the security platform currently shaping my testing craft."
        />

        {/* Row 1 — two standard cards */}
        <div className="proj-top grid gap-6 sm:grid-cols-2">
          {topProjects.map((project) => (
            <div key={project.title} className="project-card">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Row 2 — featured card, centered & larger */}
        {featured && (
          <div className="proj-featured-wrap mt-8 opacity-0 md:px-8 xl:px-16">
            <FeaturedCard project={featured} />
          </div>
        )}
      </div>
    </section>
  )
}