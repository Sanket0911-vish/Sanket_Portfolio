// ------------------------------------------------------------------
// RESUME BUTTON
// Reusable, accessible action to view or download the resume PDF.
//  - variant="view"     : opens the PDF in a new tab
//  - variant="download" : triggers a download via the download attr
// Uses semantic <a> (real navigation) for correct keyboard/focus/screen-
// reader behaviour, an icon, and an "Updated" tooltip label option.
// ------------------------------------------------------------------
interface ResumeButtonProps {
  variant?: 'view' | 'download'
  /** Optional small "Updated Resume" pill that sits beside the label. */
  updated?: boolean
  /** Adds an accent indicator on the primary CTA. */
  primary?: boolean
  className?: string
}

const RESUME_FILE_NAME = 'Sanket_Padule_Resume_2026.pdf'
const RESUME_URL = `/${RESUME_FILE_NAME}`

export default function ResumeButton({
  variant = 'view',
  updated = false,
  primary = false,
  className = '',
}: ResumeButtonProps) {
  const isDownload = variant === 'download'

  const icon = isDownload ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-[3px]"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )

  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-mono text-sm tracking-wide transition-all duration-300 active:scale-[0.98]'

  const style = primary
    ? 'bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-[0_0_0_0_rgba(99,102,241,0.4)] hover:from-indigo-400 hover:via-indigo-500 hover:to-purple-500 hover:shadow-[0_0_28px_rgba(99,102,241,0.65)] hover:scale-[1.04]'
    : 'border border-line text-cream hover:border-indigo-400/70 hover:text-indigo-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:scale-[1.04]'

  return (
    <a
      href={RESUME_URL}
      target={isDownload ? undefined : '_blank'}
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      type="application/pdf"
      download={isDownload ? RESUME_FILE_NAME : undefined}
      aria-label={isDownload ? 'Download Resume' : 'View Resume'}
      className={`${base} ${style} ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      <span className="relative transition-transform duration-300 group-hover:translate-y-[-2px]">
        {icon}
      </span>
      <span className="relative">
        {isDownload ? 'Download CV' : 'View Resume'}
      </span>
      {isDownload && (
        <span className="relative hidden font-mono text-xs tracking-wider text-fog/80 sm:inline-block">
          PDF&nbsp;•&nbsp;1&nbsp;page
        </span>
      )}
      {updated && (
        <span className="relative">
          <span
            className={`hidden items-center rounded-full px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase sm:inline-flex ${
              primary ? 'bg-ink/15 text-white' : 'bg-indigo-400/10 text-indigo-300'
            }`}
          >
            <span
              className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${
                primary ? 'bg-white' : 'bg-indigo-400'
              }`}
            />
            Updated
          </span>
        </span>
      )}
    </a>
  )
}

// ------------------------------------------------------------------
// RESUME BUTTON GROUP
// Convenience pair ("View" + "Download") used as the Hero primary CTA.
// ------------------------------------------------------------------
export function ResumeButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <ResumeButton variant="view" primary updated />
      <ResumeButton variant="download" />
    </div>
  )
}
