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

export default function Logo({ className = '', stacked = true }) {
  return (
    <Link to="/" className={`group inline-flex flex-col items-center gap-1 ${className}`}>
      <Emblem className="h-8 w-8 text-pink/80 transition-colors duration-500 group-hover:text-pink md:h-9 md:w-9" />
      <span
        className={`brand-word text-pink transition-colors duration-500 group-hover:text-ivory ${
          stacked ? 'text-[17px] md:text-[21px]' : 'text-[16px]'
        }`}
      >
        Maison Peonia
      </span>
    </Link>
  )
}
