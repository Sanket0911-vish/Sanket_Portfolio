// ------------------------------------------------------------------
// SPOTLIGHT
// A fixed, mouse-following radial glow that sits very low in the z-
// stack. It adds a subtle ambient "light source" feel that responds
// to the user's pointer — a common Awwwards-tier visual cue.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'

export default function Spotlight() {
  const ref = useRef<HTMLDivElement | null>(null)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches

  useEffect(() => {
    if (reduced || coarse || !ref.current) return

    gsap.set(ref.current, { xPercent: -50, yPercent: -50, autoAlpha: 0 })

    const xTo = gsap.quickTo(ref.current, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(ref.current, 'y', { duration: 0.6, ease: 'power3' })

    let shown = false
    const onMove = (e: MouseEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      if (!shown) {
        shown = true
        gsap.to(ref.current, { autoAlpha: 1, duration: 1.2, ease: 'power2.out' })
      }
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced, coarse])

  if (reduced || coarse) return null

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[4]"
      style={{
        willChange: 'transform',
        width: '48rem',
        height: '48rem',
        background:
          'radial-gradient(circle, rgba(245,181,68,0.045) 0%, rgba(138,99,255,0.02) 40%, transparent 65%)',
        transform: 'translate(-50%,-50%)',
      }}
    />
  )
}