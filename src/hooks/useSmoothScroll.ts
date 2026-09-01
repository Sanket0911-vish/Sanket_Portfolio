// ------------------------------------------------------------------
// SMOOTH SCROLL HOOK
// Boots Lenis (Apple-style inertia scrolling), wires it into GSAP's
// ticker + ScrollTrigger, and routes all `a[href^="#"]` clicks through
// smooth scrolling. Skipped entirely when the user prefers reduced
// motion (native scroll is used instead).
// ------------------------------------------------------------------
import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { setLenis } from '../lib/lenis'

export default function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const coarse = window.matchMedia('(pointer: coarse)').matches

    const lenis = new Lenis({
      lerp: 0.08, // inertia — the "Apple" feel
      smoothWheel: true,
      // Keep native touch scrolling on mobile for reliability.
      syncTouch: !coarse,
    })
    setLenis(lenis)

    // Keep ScrollTrigger in sync with Lenis-driven scroll positions.
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP's requestAnimationFrame for one clock.
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Global anchor routing -> all in-page links become buttery smooth.
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null
      if (!target) return
      const hash = target.getAttribute('href')
      if (!hash || hash === '#') return
      const el = document.querySelector(hash)
      if (!el) return
      e.preventDefault()
      // If a mobile menu just closed, Lenis may still be stopped.
      lenis.start()
      lenis.scrollTo(el as HTMLElement, { offset: -76, duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])
}