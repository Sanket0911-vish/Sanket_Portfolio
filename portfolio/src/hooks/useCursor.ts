// ------------------------------------------------------------------
// CURSOR HOOK
// Drives a premium custom cursor: a white dot (mix-blend-difference so
// it inverts over any background, Apple-style) plus a trailing ring
// that eases behind it. Hovering interactive elements scales the ring
// and can show a small label (read from `data-cursor-label`).
// Auto-disabled on touch devices & reduced motion.
// ------------------------------------------------------------------
import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'

export function useCursor() {
  // Positioned children live inside this wrapper so they fade together.
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const labelRef = useRef<HTMLDivElement | null>(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse || !dotRef.current || !ringRef.current) return

    // Center every element on the pointer.
    gsap.set([dotRef.current, ringRef.current], { xPercent: -50, yPercent: -50 })
    if (labelRef.current) gsap.set(labelRef.current, { xPercent: -50, yPercent: -50 })

    const xDot = gsap.quickTo(dotRef.current, 'x', { duration: 0.12, ease: 'power3' })
    const yDot = gsap.quickTo(dotRef.current, 'y', { duration: 0.12, ease: 'power3' })
    const xRing = gsap.quickTo(ringRef.current, 'x', { duration: 0.5, ease: 'power3' })
    const yRing = gsap.quickTo(ringRef.current, 'y', { duration: 0.5, ease: 'power3' })
    const xLabel = labelRef.current
      ? gsap.quickTo(labelRef.current, 'x', { duration: 0.5, ease: 'power3' })
      : null
    const yLabel = labelRef.current
      ? gsap.quickTo(labelRef.current, 'y', { duration: 0.5, ease: 'power3' })
      : null

    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) gsap.to(cursorRef.current, { autoAlpha: 1, duration: 0.3 })
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
      xLabel?.(e.clientX)
      yLabel?.(e.clientY)
    }

    const onLeave = () => {
      if (cursorRef.current) gsap.to(cursorRef.current, { autoAlpha: 0, duration: 0.2 })
    }

    if (cursorRef.current) gsap.set(cursorRef.current, { autoAlpha: 0 })
    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    setIsActive(true)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  // `hover(true, 'View')` scales the ring & shows a label; `hover(false)`
  // returns to the idle state.
  const hover = useCallback((on: boolean, label = '') => {
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        scale: on ? 2.4 : 1,
        backgroundColor: on ? 'rgba(245,181,68,0.10)' : 'transparent',
        borderColor: on ? 'rgba(245,181,68,0.9)' : 'rgba(244,241,234,0.5)',
        duration: 0.35,
        ease: 'power3.out',
      })
    }
    if (dotRef.current) {
      gsap.to(dotRef.current, { scale: on ? 0.4 : 1, duration: 0.35, ease: 'power3.out' })
    }
    if (labelRef.current) {
      labelRef.current.textContent = label
      gsap.to(labelRef.current, { autoAlpha: on && label ? 1 : 0, duration: 0.3 })
    }
  }, [])

  return { cursorRef, dotRef, ringRef, labelRef, isActive, hover }
}