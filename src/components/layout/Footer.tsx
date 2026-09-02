// ------------------------------------------------------------------
// FOOTER
// Closing section with a big "call to action" link, then a row of
// social links and copyright. The oversized name uses the hollow
// outline utility for a subtle editorial contrast.
// ------------------------------------------------------------------
import { useReveal } from '../../hooks/useReveal'
import { scrollToTarget } from '../../lib/lenis'

export default function Footer() {
  // Reveal the footer content when it scrolls into view.
  useReveal('.footer-reveal', { stagger: 0.1, y: 30 })

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        {/* Big back-to-top incentive */}
        <div className="footer-reveal mb-16 md:mb-24">
          <p className="mb-4 font-mono text-sm tracking-[0.3em] text-fog uppercase">
            Have a QA or AI-testing need?
          </p>
          <a
            href="mailto:spadule8009@gmail.com"
            data-cursor-label="Email me"
            className="group inline-block"
          >
            <span className="block font-display text-4xl leading-none tracking-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-6xl md:text-8xl">
              Let's ship clean
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1 group-hover:rotate-12 text-accent">
                →
              </span>
            </span>
          </a>
        </div>

        {/* Divider row */}
        <div className="footer-reveal mb-10 flex items-center gap-4">
          <span className="h-px flex-1 bg-line" />
          <button
            onClick={() => scrollToTarget(0, 0)}
            className="group font-mono text-xs tracking-widest text-fog uppercase transition-colors hover:text-accent"
          >
            Back to top
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </button>
          <span className="h-px flex-1 bg-line" />
        </div>

        {/* Bottom row */}
        <div className="footer-reveal flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="font-mono text-sm text-fog">
            © {new Date().getFullYear()} Sanket Padule — Built with React, Tailwind & GSAP.
          </p>

          <ul className="flex items-center gap-6">
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sanket-padule/' },
              { label: 'GitHub', href: 'https://github.com/Sanket0911-vish' },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.label} Profile`}
                  className="group relative font-mono text-sm text-fog transition-colors hover:text-cream"
                >
                  {s.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized decorative name */}
      <div className="footer-reveal pointer-events-none select-none px-6 pb-4">
        <p className="text-outline overflow-hidden whitespace-nowrap font-display text-[22vw] leading-none tracking-tight opacity-60">
          Sanket
        </p>
      </div>
    </footer>
  )
}
