export default function FloralDivider({ className = '', width = 'w-40' }) {
  return (
    <div className={`flex items-center gap-3 ${width} ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-35" />
      <svg viewBox="0 0 44 26" className="h-5 w-10" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M22 23c0-6.5 0-10 0-14.5" />
        <path d="M22 13.5c-4.2-1-6.4-3.2-7.4-7.4 4.2 0 6.4 2.2 7.4 7.4Z" />
        <path d="M22 17c4.2-1 6.4-3.2 7.4-7.4-4.2 0-6.4 2.2-7.4 7.4Z" />
        <circle cx="22" cy="5.6" r="2.3" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-35" />
    </div>
  )
}
