// ------------------------------------------------------------------
// JOURNEY
// The storytelling centerpiece: a vertical timeline that tells the
// story of Sanket's growth as a QA professional. A glowing spine
// draws upward as the user scrolls, and each phase node slides in
// with an icon badge. Reduced-motion users get the full timeline.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { journey } from '../../data/journey'
import SectionHeading from '../ui/SectionHeading'

// Icon sprites keyed by the `icon` string in the journey data.
const icons: Record<string, ReactNode> = {
  home: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-accent">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5" />
    </svg>
  ),
  search: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-accent">
      <circle cx="11" cy="11" r="7" strokeLinecap="round" strokeWidth="1.8" />
      <path strokeLinecap="round" strokeWidth="1.8" d="m20 20-3.2-3.2" />
    </svg>
  ),
  check: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-accent">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="m5 13 4 4L19 7" />
    </svg>
  ),
  shield: (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-accent">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 3 5 6v6c0 4 3 6.5 7 8 4-1.5 7-4 7-8V6l-7-3Z" />
    </svg>
  ),
}

export default function Journey() {
  const rootRef = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      if (progressRef.current) progressRef.current.style.transform = 'scaleY(1)'
      return
    }
    if (!rootRef.current) return

    const ctx = gsap.context(() => {
      // Draw the timeline spine top to bottom as the user reads.
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey-list',
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.8,
          },
        },
      )

      // Reveal each phase: card fades/slides up, node badge pops in.
      gsap.utils.toArray<HTMLElement>('.journey-phase').forEach((phase) => {
        gsap.fromTo(
          phase,
          { autoAlpha: 0, y: 60 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: phase, start: 'top 80%', once: true },
          },
        )
        gsap.fromTo(
          phase.querySelector('.journey-node'),
          { scale: 0, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            scrollTrigger: { trigger: phase, start: 'top 80%', once: true },
          },
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="journey"
      ref={rootRef}
      className="relative px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          index="03"
          eyebrow="Journey"
          title={
            <>
              1.5 years,
              <br />
              <span className="text-gradient">told as a story.</span>
            </>
          }
          description="From my first test case to owning module quality and AI validation — the phases that built how I think about quality."
        />

        <div className="journey-list relative">
          {/* Vertical spine */}
          <div className="absolute top-2 bottom-2 left-6 w-px bg-line md:left-[3.4rem]">
            <div
              ref={progressRef}
              className="absolute inset-0 origin-top"
              style={{
                transform: 'scaleY(0)',
                background: 'linear-gradient(to bottom, #f5b544, #8a63ff, #34d399)',
              }}
            />
          </div>

          {/* Phases */}
          <div className="space-y-14 pl-16 md:pl-28">
            {journey.map((phase) => (
              <article key={phase.title} className="journey-phase relative">
                {/* Node badge (sits on the spine) */}
                <div className="journey-node absolute top-1 -left-[3.35rem] z-10 grid h-12 w-12 place-items-center rounded-full border border-accent/50 bg-ink text-lg shadow-[0_0_30px_-6px_rgba(245,181,68,0.5)] md:-left-[4.35rem]">
                  {icons[phase.icon] ?? icons.check}
                </div>

                {/* Period + tag */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-widest text-accent">
                    {phase.period}
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-accent uppercase">
                    {phase.tag}
                  </span>
                </div>

                {/* Card */}
                <div className="mt-3 glass rounded-2xl p-6 transition-colors duration-300 hover:border-accent/30 md:p-7">
                  <h3 className="mb-4 font-display text-2xl text-cream md:text-3xl">
                    {phase.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {phase.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-fog"
                      >
                        <span className="mt-1 text-accent">&#9655;</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}