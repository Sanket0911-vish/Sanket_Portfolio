// ------------------------------------------------------------------
// SCROLL HINT
// A minimal indicator at the bottom of the hero inviting the user to
// scroll. Includes an animated mouse / line that drifts downward.
// ------------------------------------------------------------------
export default function ScrollHint() {
  return (
    <div className="hero-label absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
      <span className="font-mono text-[10px] tracking-[0.25em] text-fog uppercase">
        Scroll
      </span>
      <span className="relative block h-10 w-6 rounded-full border border-line">
        <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-accent" />
        {/* drifting dot via animation */}
        <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 animate-bounce rounded-full bg-accent" />
      </span>
    </div>
  )
}
