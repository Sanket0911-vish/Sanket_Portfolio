// ------------------------------------------------------------------
// SKILLS
// Three category columns. Each skill renders an animated progress bar
// that fills from its current value when the section scrolls into
// view (GSAP). Bars carry an accent color per skill.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'

export default function Skills() {
  const rootRef = useRef<HTMLElement | null>(null)

  // Animate every skill bar's width when the block enters the viewport.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Reduced motion: set final widths instantly, no animation.
    if (reduced) {
      gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((bar) => {
        if (bar.dataset.fill) bar.style.width = `${bar.dataset.fill}%`
      })
      return
    }

    if (!rootRef.current) return

    const ctx = gsap.context(() => {
      // Widths start from 0, animate to the target percentage via attr.
      gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((bar) => {
        const target = bar.dataset.fill
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              once: true,
            },
          },
        )
      })

      // Fade the columns in with a stagger.
      gsap.fromTo(
        '.skills-col',
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={rootRef}
      className="relative px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title={
            <>
              Testing every layer
              <br />
              <span className="text-gradient">before it reaches you.</span>
            </>
          }
        />

        <div className="grid gap-10 md:grid-cols-3">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="skills-col glass rounded-2xl p-8">
              {/* Category header */}
              <p className="font-mono text-xs tracking-[0.3em] text-accent uppercase">
                {cat.title}
              </p>
              <p className="mt-2 mb-8 text-sm text-fog">{cat.blurb}</p>

              {/* Skill bars */}
              <ul className="space-y-6">
                {cat.skills.map((skill) => (
                  <li key={skill.name} className="group" title={`${skill.level}%`}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-sm text-cream">
                        {skill.icon && (
                          <span className="mr-2 text-accent" aria-hidden="true">
                            {skill.icon}
                          </span>
                        )}
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-fog">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                      <div
                        data-fill={skill.level}
                        className="h-full rounded-full transition-shadow duration-300"
                        style={{
                          width: 0,
                          background: skill.accent,
                          boxShadow: `0 0 12px ${skill.accent}55`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
