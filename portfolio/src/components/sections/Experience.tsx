// ------------------------------------------------------------------
// EXPERIENCE
// A vertical timeline. A vertical progress line draws through the
// timeline as the user scrolls (scaleY scrubbed via ScrollTrigger),
// and each card reveals with a parallax offset for depth.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { experiences } from '../../data/experience'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  const rootRef = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Reduced motion: show the full spine, no animation.
    if (reduced) {
      if (progressRef.current) progressRef.current.style.transform = 'scaleY(1)'
      return
    }

    if (!rootRef.current) return

    const ctx = gsap.context(() => {
      // Animate the timeline spine from top to bottom, scrubbed to scroll.
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-list',
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      )

      // Reveal each card with a slight alternating offset.
      gsap.utils.toArray<HTMLElement>('.exp-card').forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 50 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              once: true,
            },
          },
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={rootRef}
      className="relative px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Milestones"
          title={
            <>
              The releases I've
              <br />
              <span className="text-gradient">held to the line.</span>
            </>
          }
        />

        <div className="exp-list relative">
          {/* Timeline spine container */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-line md:left-6">
            {/* Animated progress spine */}
            <div
              ref={progressRef}
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent to-[#8a63ff]"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {/* Cards */}
          <div className="space-y-16 pl-8 md:pl-20">
            {experiences.map((exp) => (
              <article key={exp.company} className="exp-card relative">
                {/* Node dot on the spine */}
                <span className="absolute top-2 -left-8 h-3 w-3 rounded-full border-2 border-accent bg-ink md:-left-[1.825rem]" />

                <div className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-accent/30 md:p-8">
                  {/* Header */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl text-cream">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs tracking-widest text-accent">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mb-4 font-mono text-sm text-fog">
                    {exp.company} · {exp.location}
                  </p>

                  <p className="mb-5 text-sm leading-relaxed text-fog">
                    {exp.description}
                  </p>

                  {/* Stack tags */}
                  <div className="mb-5 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mist"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-fog"
                      >
                        <span className="mt-1 text-accent">▹</span>
                        {h}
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
