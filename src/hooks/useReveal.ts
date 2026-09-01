// ------------------------------------------------------------------
// REVEAL HOOK
// Attaches ScrollTrigger reveals to a set of elements using GSAP.
// - Fades + slides elements in as they enter the viewport.
// - Cleans up all triggers when the component unmounts.
// - Skipped entirely when the user prefers reduced motion.
// ------------------------------------------------------------------
import { useEffect } from 'react'
import { gsap } from '../lib/gsap'

interface RevealOptions {
  stagger?: number
  y?: number
  duration?: number
  delay?: number
  start?: string
}

export function useReveal<T extends HTMLElement = HTMLElement>(
  selector: string,
  options: RevealOptions = {},
) {
  const { stagger = 0.12, y = 40, duration = 0.9, delay = 0, start = 'top 85%' } =
    options

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    // Batch selector against the document; gsap.utils.toArray handles
    // both strings and refs.
    const elements = gsap.utils.toArray<T>(selector)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          ease: 'power3.out',
          delay,
          stagger,
          scrollTrigger: {
            trigger: elements[0],
            start,
            once: true,
          },
        },
      )
    })

    return () => ctx.revert()
  }, [selector, stagger, y, duration, delay, start])
}
