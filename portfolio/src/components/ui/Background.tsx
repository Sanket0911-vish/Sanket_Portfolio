// ------------------------------------------------------------------
// BACKGROUND
// A fixed ambient backdrop that builds depth through multiple layers:
// - Base ink wash
// - Radial accent glows (top-left warm, bottom-right cool)
// - Parallax perspective grid
// - Floating animated orbs (slow drift)
// - A slow-rotating accent ring
// - Film grain (SVG noise)
// - Vignette overlay
// ------------------------------------------------------------------
import { useParallax } from '../../hooks/useParallax'

export default function Background() {
  // Grid scrolls at 6% speed — deeper layer.
  const gridRef = useParallax<HTMLDivElement>({ yPercent: 6 })
  // Closest ambient layer drifts opposite.
  const glowRef = useParallax<HTMLDivElement>({ yPercent: -10 })

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {/* Base ink */}
      <div className="absolute inset-0 bg-ink" />

      {/* Warm radial glow — top-left */}
      <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-accent/10 blur-[120px]" />

      {/* Cool radial glow — bottom-right */}
      <div className="absolute right-0 bottom-0 h-[35rem] w-[35rem] translate-x-1/2 rounded-full bg-[#8a63ff]/10 blur-[140px]" />

      {/* Perspective grid — parallax depth layer */}
      <div
        ref={gridRef}
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,181,68,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,181,68,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)',
        }}
      />

      {/* Ambient glow layer — moves in opposite direction */}
      <div
        ref={glowRef}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 50%, rgba(245,181,68,0.06) 0%, transparent 70%)',
        }}
      />

      {/* ── Floating orbs ── */}
      <div className="animate-float absolute left-[8%] top-[28%] h-40 w-40 rounded-full bg-accent/[0.07] blur-[80px]" />
      <div className="animate-float absolute right-[12%] top-[55%] h-56 w-56 rounded-full bg-[#8a63ff]/[0.07] blur-[90px] [animation-delay:2.5s]" />
      <div className="animate-float absolute left-[40%] bottom-[12%] h-32 w-32 rounded-full bg-[#38bdf8]/[0.06] blur-[70px] [animation-delay:1.2s]" />

      {/* Slow-rotating accent ring — decorative depth */}
      <div
        className="absolute left-[18%] top-[22%] h-72 w-72 rounded-full border border-accent/[0.06]"
        style={{ animation: 'spinSlow 28s linear infinite' }}
      />
      <div
        className="absolute right-[22%] bottom-[18%] h-52 w-52 rounded-full border border-[#8a63ff]/[0.05]"
        style={{ animation: 'spinSlow 36s linear infinite reverse' }}
      />

      {/* ── Film grain overlay ── */}
      <div
        className="absolute inset-0 mix-blend-overlay opacity-[0.035]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 50%, transparent 55%, rgba(5,6,10,0.85) 100%)',
        }}
      />
    </div>
  )
}