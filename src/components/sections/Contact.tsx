// ------------------------------------------------------------------
// CONTACT
// A bold closing section with clickable email + LinkedIn CTAs, plus a
// minimal glassmorphism card and a decorative parallax glow.
// ------------------------------------------------------------------
import { useParallax } from '../../hooks/useParallax'
import { useReveal } from '../../hooks/useReveal'
import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'

export default function Contact() {
  useReveal('.contact-reveal', { stagger: 0.12, y: 40 })
  const glowRef = useParallax<HTMLDivElement>({ yPercent: 15 })

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-40"
    >
      {/* Decorative glow that drifts while scrolling */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title={
            <>
              Let's ship something
              <br />
              <span className="text-gradient">that actually holds up.</span>
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12">
          {/* Left: pitch + big CTAs */}
          <div className="contact-reveal md:col-span-7">
            <p className="max-w-lg text-lg leading-relaxed text-fog">
              Hiring for QA, AI testing, or security work? I'm always up for a
              conversation about making things that break — on purpose, in
              staging, before anyone else has to find out.
            </p>

            {/* Email — primary CTA */}
            <a
              href={`mailto:${profile.email}`}
              data-cursor-label="Email"
              className="group mt-12 inline-flex items-center gap-3 font-display text-2xl text-cream transition-colors duration-300 hover:text-accent sm:text-4xl md:text-5xl"
            >
              {profile.email}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-1 group-hover:rotate-12 text-accent">
                →
              </span>
            </a>

            {/* LinkedIn — secondary CTA */}
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="Connect"
              className="group mt-8 inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 font-mono text-sm text-mist transition-all duration-300 hover:border-accent/50 hover:text-accent"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
              >
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-8.5c0-2.03-.04-4.63-2.82-4.63-2.82 0-3.25 2.2-3.25 4.48V24H8V8z" />
              </svg>
              linkedin.com/in/sanket-padule
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

          {/* Right: reach me card */}
          <div className="contact-reveal md:col-span-5">
            <div className="glass rounded-2xl p-8">
              <p className="mb-6 font-mono text-xs tracking-[0.3em] text-accent uppercase">
                // reach me
              </p>
              <ul className="space-y-5 font-mono text-sm">
                {[
                  ['Email', profile.email],
                  ['Location', profile.location],
                  ['Timezone', 'IST (GMT +5:30)'],
                  ['Status', profile.availability],
                ].map(([k, v]) => (
                  <li
                    key={k}
                    className="flex items-start justify-between gap-6 border-b border-line pb-5 last:border-0 last:pb-0"
                  >
                    <span className="shrink-0 text-fog">{k}</span>
                    <span className="text-right text-cream">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}