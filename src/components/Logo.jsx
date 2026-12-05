import { Link } from 'react-router-dom'

export function Emblem({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" opacity="0.4" />
      <g opacity="0.85">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse key={angle} cx="24" cy="13.6" rx="4" ry="7.4" transform={`rotate(${angle} 24 24)`} />
        ))}
      </g>
      <circle cx="24" cy="24" r="2.4" fill="currentColor" stroke="none" opacity="0.85" />
    </svg>
  )
}

export function Flourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 10"
      className={`h-[7px] w-[76px] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden="true"
    >
      <path d="M2 5h40M78 5h40" opacity="0.55" />
      <path d="M60 1.4 63.4 5 60 8.6 56.6 5 60 1.4Z" />
      <circle cx="49" cy="5" r="1.1" fill="currentColor" stroke="none" opacity="0.8" />
      <circle cx="71" cy="5" r="1.1" fill="currentColor" stroke="none" opacity="0.8" />
    </svg>
  )
}

export default function Logo({ className = '', stacked = true, withFlourish = false }) {
  return (
    <Link to="/" className={`group inline-flex flex-col items-center gap-1.5 ${className}`}>
      <Emblem className="h-7 w-7 text-pink/80 transition-colors duration-500 group-hover:text-pink md:h-8 md:w-8" />
      <span
        className={`brand-word text-pink transition-colors duration-500 group-hover:text-ivory ${
          stacked ? 'text-[13px] md:text-[15px]' : 'text-[15px]'
        }`}
      >
        Maison Peonia
      </span>
      {withFlourish && (
        <Flourish className="text-pink/60 transition-colors duration-500 group-hover:text-pink" />
      )}
    </Link>
  )
}
