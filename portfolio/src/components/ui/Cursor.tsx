// ------------------------------------------------------------------
// CUSTOM CURSOR
// Wires the useCursor hook to the DOM and delegates ALL pointer
// interactions globally (event delegation), so any element with
// `data-cursor-label="View"` gets an animated label badge on hover.
// Also hides the native cursor while active (fine pointers only).
// ------------------------------------------------------------------
import { useEffect } from 'react'
import { useCursor } from '../../hooks/useCursor'

const INTERACTIVE =
  'a, button, [data-cursor], [data-cursor-label], [role="button"], input, textarea, select'

export default function Cursor() {
  const { cursorRef, dotRef, ringRef, labelRef, isActive, hover } = useCursor()

  // Global hover detection — scales the cursor & shows labels.
  useEffect(() => {
    if (!isActive) return

    const onPointerOver = (e: Event) => {
      const el = (e.target as HTMLElement).closest?.(INTERACTIVE) as
        | HTMLElement
        | null
      if (el) hover(true, el.getAttribute('data-cursor-label') ?? '')
    }
    const onPointerOut = (e: Event) => {
      const el = (e.target as HTMLElement).closest?.(INTERACTIVE) as
        | HTMLElement
        | null
      if (el) hover(false)
    }

    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)

    return () => {
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
    }
  }, [isActive, hover])

  // Hide the native cursor while the custom one is live.
  useEffect(() => {
    if (isActive) {
      document.documentElement.classList.add('has-cursor')
      return () => document.documentElement.classList.remove('has-cursor')
    }
  }, [isActive])

  // NOTE: always rendered so the hook's refs exist on the first effect run;
  // it stays invisible until the first mouse move (handled in useCursor).
  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ opacity: 0, visibility: 'hidden', willChange: 'opacity' }}
    >
      {/* Leading dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-cream"
        style={{ willChange: 'transform' }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-10 w-10 rounded-full border border-cream/50"
        style={{ willChange: 'transform' }}
      />
      {/* Hover label (shown via data-cursor-label) */}
      <div
        ref={labelRef}
        className="absolute left-0 top-0 font-mono text-[10px] tracking-[0.25em] whitespace-nowrap text-cream uppercase"
        style={{ willChange: 'transform', opacity: 0, visibility: 'hidden' }}
      />
    </div>
  )
}