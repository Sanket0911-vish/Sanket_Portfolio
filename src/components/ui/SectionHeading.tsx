// ------------------------------------------------------------------
// SECTION HEADING
// Reusable eyebrow + title block used at the top of every section.
// Features a cinematic reveal sequence:
//  - Eyebrow number + rule wipes in (scaleX)
//  - Title lifts into view via clip-mask overflow
//  - Description fades up
//  - A giant ghost section number drifts in from the right (depth)
// All driven by a single ScrollTrigger timeline so timing stays tight.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: React.ReactNode
  description?: string
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 85%',
          once: true,
        },
      })

      tl.from('.sh-eyebrow', { autoAlpha: 0, y: 14, duration: 0.6, ease: 'power3.out' })
        .from(
          '.sh-rule',
          { scaleX: 0, duration: 1, ease: 'power3.inOut' },
          '-=0.4',
        )
        .from(
          '.sh-title-line',
          { yPercent: 110, duration: 1, stagger: 0.08, ease: 'power4.out' },
          '-=0.6',
        )
        .from(
          '.sh-desc',
          { autoAlpha: 0, y: 20, duration: 0.8, ease: 'power3.out' },
          '-=0.5',
        )
        .from(
          '.sh-ghost',
          { autoAlpha: 0, x: 80, duration: 1.2, ease: 'power3.out' },
          '-=1',
        )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="relative mb-14 md:mb-20">
      {/* Ghost section number — decorative depth */}
      <div
        className="sh-ghost pointer-events-none select-none absolute -right-4 -top-12 font-display text-[8rem] leading-none tracking-tight opacity-0 sm:text-[10rem] lg:-right-8"
        aria-hidden="true"
      >
        <span className="text-outline">{index}</span>
      </div>

      {/* Eyebrow row */}
      <div className="sh-eyebrow mb-6 flex items-center gap-4">
        <span className="font-mono text-sm text-accent">({index})</span>
        <span className="font-mono text-xs tracking-[0.3em] text-fog uppercase">
          {eyebrow}
        </span>
        <span className="sh-rule inline-block h-px flex-1 origin-left bg-gradient-to-r from-accent/80 to-line" />
      </div>

      {/* Title (clip-masked for cinematic lift) */}
      <div className="overflow-hidden">
        <h2 className="sh-title-line max-w-4xl text-4xl leading-[1.05] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h2>
      </div>

      {description && (
        <p className="sh-desc mt-6 max-w-2xl text-base leading-relaxed text-fog">
          {description}
        </p>
      )}
    </div>
  )
}