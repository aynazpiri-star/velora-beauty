export default function Logo({ tone = 'light', className = '' }) {
  const primary = tone === 'light' ? 'text-white' : 'text-ink'
  const secondary = tone === 'light' ? 'text-white/45' : 'text-ink/40'

  return (
    <a
      href="#home"
      aria-label="YU.MED DENTAL CARE"
      className={`group flex flex-col items-end leading-none ${className}`}
    >
      <span
        className={`text-[19px] font-semibold tracking-[0.3em] transition-colors sm:text-[22px] ${primary}`}
        dir="ltr"
      >
        YU.MED
      </span>
      <span
        className={`mt-1.5 text-[8px] font-medium tracking-[0.42em] transition-colors sm:text-[9px] ${secondary}`}
        dir="ltr"
      >
        DENTAL CARE
      </span>
    </a>
  )
}
