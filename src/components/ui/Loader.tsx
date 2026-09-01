// ------------------------------------------------------------------
// LOADER / PRELOADER
// A brief cinematic intro: a counter ticks from 0 to 100 while a
// curtain scales up to reveal the site. Fires the `onComplete`
// callback so the Hero intro can begin once loading finishes.
// ------------------------------------------------------------------
import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [count, setCount] = useState(0)

  // Animate the numeric counter with a requestAnimationFrame loop.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCount(100)
      if (rootRef.current) rootRef.current.style.display = 'none'
      onComplete()
      return
    }

    const duration = 1400
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      // Ease progress with an exponential-out feel.
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * 100))

      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        // Counter finished — animate the curtain away.
        setTimeout(() => {
          if (rootRef.current) {
            gsap.to(rootRef.current, {
              yPercent: -100,
              duration: 0.9,
              ease: 'power4.inOut',
              onComplete: () => {
                rootRef.current!.style.display = 'none'
                onComplete()
              },
            })
          }
        }, 200)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex items-end justify-between bg-ink px-8 pb-10 md:px-14"
    >
      {/* Left label */}
      <span className="font-mono text-xs tracking-[0.3em] text-fog uppercase">
        Portfolio
      </span>

      {/* Big counter */}
      <span className="font-display text-[26vw] leading-none tracking-tight text-cream md:text-[16vw]">
        {count}
        <span className="text-accent">%</span>
      </span>
    </div>
  )
}
