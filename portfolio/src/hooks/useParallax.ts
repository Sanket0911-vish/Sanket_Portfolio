// ------------------------------------------------------------------
// PARALLAX HOOK
// Gives an element a scrub-linked parallax translation as it scrolls.
// Can be used to simulate depth by moving layers at different rates.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

interface ParallaxOptions {
  yPercent?: number // travel distance as % of element height (e.g. 30)
  start?: string
  end?: string
}

export function useParallax<T extends HTMLElement = HTMLElement>(
  options: ParallaxOptions = {},
) {
  const ref = useRef<T | null>(null)
  const { yPercent = 20, start = 'top bottom', end = 'bottom top' } = options

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    if (!ref.current) return

    const el = ref.current

    const tween = gsap.to(el, {
      yPercent,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [yPercent, start, end])

  return ref
}
