// ------------------------------------------------------------------
// ABOUT
// A narrative section that introduces who Sanket is. Uses a large
// pull-quote treatment plus a two-column layout with stats and a
// mono-style "bio" paragraph for an editorial feel.
// ------------------------------------------------------------------
import { useParallax } from '../../hooks/useParallax'
import { useReveal } from '../../hooks/useReveal'
import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  // Reveal inner blocks on scroll.
  useReveal('.about-reveal', { stagger: 0.12, y: 40 })
  // Slow parallax on the decorative pull-quote.
  const quoteRef = useParallax<HTMLDivElement>({ yPercent: 12 })

  return (
    <section id="about" className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Every bug I find,
              <br />
              <span className="text-gradient">a better product earns.</span>
            </>
          }
          description="A QA Engineer and AI testing specialist from Pune, passionate about finding the bug before anyone else does."
        />

        <div className="grid gap-12 md:grid-cols-12">
          {/* Left: bio */}
          <div className="about-reveal md:col-span-7">
            <p className="font-display text-2xl leading-relaxed text-cream md:text-3xl">
              I'm a QA engineer who treats testing as product craft — part
              detective, part engineer, part professional skeptic.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fog">
              With 1.5+ years of experience in manual testing across web,
              mobile, and desktop apps, API testing, and security testing, I've built a reputation for
              finding critical bugs and validating AI agent outputs. My focus
              today is keeping LLM-powered products honest — designing prompt
              tests, detecting hallucinations, and verifying model answers
              against real data.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fog">
              On the security side I run OWASP-based passes, hunting IDOR and
              access-control gaps in chat platforms, and I pressure-test APIs
              with Postman and JMeter. The result: zero critical bug escapes
              across 3 consecutive UAT cycles.
            </p>
          </div>

          {/* Right: facts */}
          <div className="about-reveal md:col-span-5">
            <div className="glass rounded-2xl p-8">
              <p className="mb-6 font-mono text-xs tracking-[0.3em] text-accent uppercase">
                // quick facts
              </p>
              <ul className="space-y-4 font-mono text-sm">
                {[
                  ['Role', profile.role],
                  ['Base', profile.location],
                  ['Experience', '1.5+ years · QA & AI'],
                  ['Currently', 'Open to QA & AI roles'],
                ].map(([k, v]) => (
                  <li
                    key={k}
                    className="flex items-center justify-between gap-6 border-b border-line pb-4 last:border-0"
                  >
                    <span className="text-fog">{k}</span>
                    <span className="text-right text-cream">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Decorative pull-quote divider */}
        <div ref={quoteRef} className="about-reveal mt-24 md:mt-32">
          <blockquote className="text-center">
            <p className="text-outline font-display text-[11vw] leading-none tracking-tight md:text-7xl">
              "Quality isn't an act,
            </p>
            <p className="text-gradient font-display text-[11vw] leading-none tracking-tight md:text-7xl">
              it's a habit."
            </p>
            <footer className="mt-6 font-mono text-sm text-fog">
              — a principle I ship by
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
