// ------------------------------------------------------------------
// SCROLL PROGRESS
// A thin, glowing accent bar pinned to the very top of the viewport.
// Its scaleX is scrubbed to the page scroll position, so it fills left
// → right as the user reads — an immediate visual reading cue.
// Rendered nothing under reduced motion (a static bar would mislead).
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!barRef.current) return

    gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left' })

    const tween = gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]"
    >
      <div
        ref={barRef}
        className="h-full origin-left"
        style={{
          transform: 'scaleX(0)',
          transformOrigin: 'left',
          background: 'linear-gradient(90deg, #f5b544, #8a63ff, #f5b544)',
          boxShadow: '0 0 14px rgba(245,181,68,0.6), 0 0 40px rgba(138,99,255,0.3)',
        }}
      />
    </div>
  )
}