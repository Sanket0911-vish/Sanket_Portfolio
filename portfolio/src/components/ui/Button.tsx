// ------------------------------------------------------------------
// BUTTON
// A magnetic, accessible CTA. Two visual variants:
//  - solid : filled accent button
//  - ghost : outlined, transparent-fill button
// Uses useMagnetic for a subtle attraction-to-cursor micro-interaction.
// Forward `data-cursor-label` (et al.) attributes for the custom cursor.
// ------------------------------------------------------------------
import { useMagnetic } from '../../hooks/useMagnetic'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'solid' | 'ghost'
  className?: string
  onClick?: () => void
  'data-cursor-label'?: string
}

export default function Button({
  children,
  href,
  variant = 'solid',
  className = '',
  onClick,
  ...rest
}: ButtonProps) {
  const ref = useMagnetic<HTMLButtonElement & HTMLAnchorElement>(0.3)

  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-mono text-sm tracking-wide transition-colors duration-300'

  const styles =
    variant === 'solid'
      ? 'bg-accent text-ink hover:bg-cream'
      : 'border border-line text-cream hover:border-accent/60 hover:text-accent'

  // A sliding sheen that wipes across on hover for extra polish.
  const sheen = (
    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
  )

  if (href) {
    return (
      <a ref={ref} href={href} onClick={onClick} className={`${base} ${styles} ${className}`} {...rest}>
        {sheen}
        <span className="relative">{children}</span>
      </a>
    )
  }

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {sheen}
      <span className="relative">{children}</span>
    </button>
  )
}