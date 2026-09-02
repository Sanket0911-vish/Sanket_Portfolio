// ------------------------------------------------------------------
// HERO
// The critical first impression. Features:
//  - A staggered, cinematic text intro that plays after the loader.
//  - A floating 3D-ish "orb" that tilts toward the pointer.
//  - Mouse-driven parallax on multiple depth layers (data-pl).
//  - Scroll-linked parallax for the text and orb columns.
//  - Floating QA-themed glass chips for depth + personality.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { profile } from '../../data/profile'
import { useParallax } from '../../hooks/useParallax'
import Button from '../ui/Button'
import { ResumeButtons } from '../ui/ResumeButton'
import ScrollHint from '../ui/ScrollHint'

interface HeroProps {
  started: boolean
}

export default function Hero({ started }: HeroProps) {
  const rootRef = useRef<HTMLElement | null>(null)
  const orbWrapRef = useRef<HTMLDivElement | null>(null)
  const orbRef = useRef<HTMLDivElement | null>(null)

  // Depth layers move at different rates on scroll.
  const backRef = useParallax<HTMLDivElement>({ yPercent: 14 })
  const frontRef = useParallax<HTMLDivElement>({ yPercent: 8 })

  // ── Cinematic intro (post-loader) ──
  useEffect(() => {
    if (!started) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-label', { y: 20, autoAlpha: 0, duration: 0.8, delay: 0.2 })
        .from(
          '.hero-line',
          { yPercent: 110, duration: 1.1, stagger: 0.09, ease: 'power4.out' },
          '-=0.4',
        )
        .from('.hero-tagline', { y: 24, autoAlpha: 0, duration: 0.8 }, '-=0.6')
        .from('.hero-cta', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.5')
        .from('.hero-stats', { y: 30, autoAlpha: 0, duration: 0.9 }, '-=0.4')
        .from(
          orbWrapRef.current,
          { scale: 0.7, autoAlpha: 0, duration: 1.2, ease: 'expo.out' },
          '-=1.1',
        )
        .from(
          '.hero-chip',
          { y: 40, autoAlpha: 0, scale: 0.9, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
          '-=0.8',
        )
    }, rootRef)

    return () => ctx.revert()
  }, [started])

  // ── Pointer-driven tilt + multi-layer mouse parallax ──
  useEffect(() => {
    const wrap = orbWrapRef.current
    if (!wrap) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    // Tilt on the inner orb.
    const quickRotX = gsap.quickTo(orbRef.current, 'rotationX', { duration: 0.8, ease: 'power3' })
    const quickRotY = gsap.quickTo(orbRef.current, 'rotationY', { duration: 0.8, ease: 'power3' })

    // Parallax layers — each data-pl="factor" element translates at that
    // percentage of the pointer offset from the container center.
    const moveables = gsap.utils.toArray<HTMLElement>('[data-pl]')
    const pairs = moveables.map((el) => ({
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
      f: parseFloat(el.dataset.pl ?? '0'),
    }))

    const onMove = (e: MouseEvent) => {
      // Measure fresh each move so scroll/resize never drifts the math.
      const rect = wrap.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      // Tilt on the inner orb.
      const rX = ((e.clientY - rect.top) / rect.height - 0.5) * -18
      const rY = ((e.clientX - rect.left) / rect.width - 0.5) * 18
      quickRotX(rX)
      quickRotY(rY)

      // Parallax offset from center.
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      pairs.forEach((p) => p.x(dx * p.f * 0.1))
      pairs.forEach((p) => p.y(dy * p.f * 0.1))
    }

    const onLeave = () => {
      quickRotX(0)
      quickRotY(0)
      pairs.forEach((p) => { p.x(0); p.y(0) })
    }

    wrap.addEventListener('mousemove', onMove)
    wrap.addEventListener('mouseleave', onLeave)

    return () => {
      wrap.removeEventListener('mousemove', onMove)
      wrap.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div ref={frontRef} className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* ─── LEFT: text ─── */}
          <div>
            <p className="hero-label mb-8 inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-xs tracking-widest text-fog uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </p>

            <h1 className="font-display text-[13vw] leading-[0.95] tracking-tight text-cream sm:text-7xl md:text-8xl lg:text-[5.5rem]">
              <span className="block overflow-hidden">
                <span className="hero-line block">QA Engineer</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">
                  <span className="text-gradient">& AI Testing</span>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-outline">Specialist</span>
              </span>
            </h1>

            <p className="hero-tagline mt-8 max-w-md text-base leading-relaxed text-fog md:text-lg">
              {profile.tagline}
            </p>

            <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
              <ResumeButtons />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Button href="#work" data-cursor-label="View">View test wins</Button>
              <Button href="#contact" variant="ghost" data-cursor-label="Hire">Hire me</Button>
            </div>
          </div>

          {/* ─── RIGHT: interactive orb + floating chips ─── */}
          <div ref={backRef} className="relative hidden lg:block">
            <div
              ref={orbWrapRef}
              className="relative mx-auto flex h-[28rem] w-[28rem] items-center justify-center [perspective:900px]"
            >
              {/* Orb body */}
              <div
                data-pl="18"
                ref={orbRef}
                className="relative h-72 w-72 rounded-full [transform-style:preserve-3d]"
                style={{ willChange: 'transform' }}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent via-[#8a63ff] to-ink opacity-90 blur-[2px]" />
                <div className="absolute inset-3 rounded-full bg-ink/40" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-display text-6xl text-cream/90">S</span>
                </div>
                {/* Rings */}
                <div
                  className="animate-float absolute -inset-6 rounded-full border border-accent/30"
                  style={{ transform: 'rotateX(65deg) rotateZ(0deg)' }}
                />
                <div className="absolute -inset-16 rounded-full border border-dashed border-line animate-float [animation-delay:2s]" />
                {/* Satellites */}
                <div className="animate-float absolute -top-8 left-6 h-2 w-2 rounded-full bg-accent" />
                <div className="animate-float absolute top-1/2 -right-10 h-1.5 w-1.5 rounded-full bg-[#8a63ff] [animation-delay:1.5s]" />
                <div className="animate-float absolute -bottom-4 left-10 h-2.5 w-2.5 rounded-full bg-cream/60 [animation-delay:3s]" />
              </div>

              {/* Glow behind orb */}
              <div data-pl="30" className="absolute h-96 w-96 rounded-full bg-accent/20 blur-[100px]" />

              {/* ── Floating QA-themed glass chips ── */}
              <div
                data-pl="50"
                className="hero-chip absolute -top-2 -left-6 rounded-xl border border-line/60 bg-ink/50 px-4 py-2.5 backdrop-blur-md"
              >
                <p className="flex items-center gap-2 font-mono text-xs text-cream/80">
                  <span className="text-emerald-400">✓</span> Test #042 — passed
                </p>
              </div>

              <div
                data-pl="35"
                className="hero-chip absolute right-0 top-20 rounded-xl border border-line/60 bg-ink/50 px-4 py-2.5 backdrop-blur-md"
              >
                <p className="flex items-center gap-2 font-mono text-xs text-cream/80">
                  <span className="text-accent">AI</span> hallucination check
                </p>
              </div>

              <div
                data-pl="65"
                className="hero-chip absolute bottom-6 left-4 rounded-xl border border-line/60 bg-ink/50 px-4 py-2.5 backdrop-blur-md"
              >
                <p className="flex items-center gap-2 font-mono text-xs text-cream/80">
                  <span className="text-[#38bdf8]">0</span> critical escapes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Stats row ─── */}
        <div className="hero-stats mt-16 grid grid-cols-3 gap-6 border-t border-line pt-8 md:mt-24">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl text-cream md:text-5xl">{s.value}</p>
              <p className="mt-1 font-mono text-xs tracking-widest text-fog uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ScrollHint />
    </section>
  )
}