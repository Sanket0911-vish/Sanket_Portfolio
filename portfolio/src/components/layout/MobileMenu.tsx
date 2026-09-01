// ------------------------------------------------------------------
// MOBILE MENU
// Full-screen overlay menu revealed with a GSAP stagger when opened.
// Controlled by the parent Navbar via `open` + `onClose`.
// ------------------------------------------------------------------
import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { setLenisRunning } from '../../lib/lenis'

const menuLinks = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Skills', href: '#skills', index: '02' },
  { label: 'Journey', href: '#journey', index: '03' },
  { label: 'Work', href: '#work', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
]

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])

  // Animate the menu in/out whenever `open` changes.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!overlayRef.current) return

    if (reduced) {
      overlayRef.current!.style.opacity = open ? '1' : '0'
      overlayRef.current!.style.visibility = open ? 'visible' : 'hidden'
      setLenisRunning(!open)
      document.body.style.overflow = open ? 'hidden' : ''
      return
    }

    const ctx = gsap.context(() => {
      if (open) {
        gsap.to(overlayRef.current, {
          autoAlpha: 1,
          duration: 0.4,
          ease: 'power2.out',
        })
        gsap.fromTo(
          linkRefs.current,
          { y: 60, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.07,
            delay: 0.1,
          },
        )
        document.body.style.overflow = 'hidden'
        setLenisRunning(false)
      } else {
        gsap.to(overlayRef.current, {
          autoAlpha: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
        document.body.style.overflow = ''
        setLenisRunning(true)
      }
    }, overlayRef)

    return () => {
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-2xl md:hidden ${
        open ? '' : 'pointer-events-none'
      }`}
      style={{ opacity: 0, visibility: 'hidden' }}
    >
      <ul className="flex flex-col gap-4">
        {menuLinks.map((link, i) => (
          <li key={link.href}>
            <a
              ref={(el) => {
                linkRefs.current[i] = el
              }}
              href={link.href}
              onClick={onClose}
              className="group flex items-baseline gap-4"
            >
              <span className="font-mono text-xs text-accent">{link.index}</span>
              <span className="font-display text-4xl text-cream transition-colors group-hover:text-accent">
                {link.label}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-12 font-mono text-xs tracking-widest text-fog uppercase">
        spadule8009@gmail.com
      </p>
    </div>
  )
}
