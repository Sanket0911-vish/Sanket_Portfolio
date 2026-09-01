// ------------------------------------------------------------------
// LENIS SINGLETON
// A harmless module-level reference to the current Lenis instance so
// components (Navbar, Footer, MobileMenu) can route scrolls through
// smooth scrolling without prop-drilling.
// ------------------------------------------------------------------
import type Lenis from 'lenis'

let sharedLenis: Lenis | null = null

export function getLenis(): Lenis | null {
  return sharedLenis
}

export function setLenis(instance: Lenis | null): void {
  sharedLenis = instance
}

export function setLenisRunning(running: boolean): void {
  if (running) sharedLenis?.start()
  else sharedLenis?.stop()
}

// Smooth-scroll helper shared by buttons & click handlers.
export function scrollToTarget(target: string | number, offset = -76): void {
  if (sharedLenis) {
    sharedLenis.scrollTo(target, { offset, duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) })
  } else if (typeof target === 'string') {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.scrollTo({ top: target, behavior: 'smooth' })
  }
}