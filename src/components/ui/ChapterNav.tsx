// ------------------------------------------------------------------
// CHAPTER NAV
// A fixed right-side storytelling indicator: a vertical list of small
// section numbers (01–05) that light up as each section enters the
// viewport via ScrollTrigger. Clicking an entry smooth-scrolls (Lenis)
// to the target section. The active label is shown next to the lit dot.
// Hidden on mobile / reduced motion.
// ------------------------------------------------------------------
import { useEffect, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'

const chapters = [
  { id: '#about', num: '01', label: 'About' },
  { id: '#skills', num: '02', label: 'Skills' },
  { id: '#journey', num: '03', label: 'Journey' },
  { id: '#experience', num: '04', label: 'Milestones' },
  { id: '#work', num: '05', label: 'Work' },
  { id: '#contact', num: '06', label: 'Contact' },
]

export default function ChapterNav() {
  const [active, setActive] = useState<number>(-1)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    const triggers: ReturnType<typeof ScrollTrigger.create>[] = []

    // Register a ScrollTrigger per section that activates when its
    // top crosses the viewport's vertical center, and clears on exit.
    chapters.forEach((ch, i) => {
      const el = gsap.utils.toArray(ch.id)[0] as HTMLElement | undefined
      if (!el) return

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActive(i),
        onEnterBack: () => setActive(i),
        onLeave: () => setActive(-1),
        onLeaveBack: () => setActive(-1),
      })
      triggers.push(st)
    })

    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <nav
      aria-label="Section chapters"
      className="fixed right-6 top-1/2 z-[60] hidden -translate-y-1/2 flex-col gap-6 items-end xl:flex"
    >
      {chapters.map((ch, i) => {
        const isActive = i === active
        return (
          <a
            key={ch.id}
            href={ch.id}
            data-cursor-label="Scroll"
            className="group relative flex items-center gap-3"
          >
            {/* Label — slides in when this chapter is active */}
            <span
              className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-all duration-500 ${
                isActive
                  ? 'ml-0 opacity-100 translate-x-0 text-accent'
                  : 'ml-2 opacity-0 translate-x-2 text-fog group-hover:opacity-60 group-hover:translate-x-0'
              }`}
            >
              {ch.label}
            </span>

            {/* Number dot */}
            <span
              className={`relative flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[9px] transition-all duration-500 ${
                isActive
                  ? 'border-accent bg-accent/15 text-accent scale-110'
                  : 'border-line text-fog/60 group-hover:border-fog/60 group-hover:text-cream'
              }`}
            >
              {ch.num}
            </span>
          </a>
        )
      })}
    </nav>
  )
}