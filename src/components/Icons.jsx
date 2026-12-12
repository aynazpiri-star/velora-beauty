const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const Svg = ({ children, className = 'h-5 w-5', ...rest }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
    {children}
  </svg>
)

export const ArrowLeft = (p) => (
  <Svg {...p}>
    <path d="M19 12H5" {...base} />
    <path d="m11 18-6-6 6-6" {...base} />
  </Svg>
)

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M5 12h14" {...base} />
    <path d="m13 6 6 6-6 6" {...base} />
  </Svg>
)

export const ArrowUpLeft = (p) => (
  <Svg {...p}>
    <path d="M17 17 7 7" {...base} />
    <path d="M7 15V7h8" {...base} />
  </Svg>
)

export const Play = (p) => (
  <Svg {...p}>
    <path d="M8 5.6v12.8L18 12 8 5.6Z" fill="currentColor" stroke="none" />
  </Svg>
)

export const Menu = (p) => (
  <Svg {...p}>
    <path d="M4 7h16" {...base} />
    <path d="M4 12h11" {...base} />
    <path d="M4 17h16" {...base} />
  </Svg>
)

export const Close = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" {...base} />
  </Svg>
)

export const Phone = (p) => (
  <Svg {...p}>
    <path
      d="M6.2 3.5h2.3l1.4 3.6-1.7 1.3a10.6 10.6 0 0 0 5.4 5.4l1.3-1.7 3.6 1.4v2.3a2.7 2.7 0 0 1-2.9 2.7A14.6 14.6 0 0 1 3.5 6.4 2.7 2.7 0 0 1 6.2 3.5Z"
      {...base}
    />
  </Svg>
)

export const Pin = (p) => (
  <Svg {...p}>
    <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" {...base} />
    <circle cx="12" cy="10" r="2.6" {...base} />
  </Svg>
)

export const Clock = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" {...base} />
    <path d="M12 7.5V12l3 1.8" {...base} />
  </Svg>
)

export const Calendar = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="3" {...base} />
    <path d="M8 3v4M16 3v4M3.5 10h17" {...base} />
  </Svg>
)

export const Check = (p) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" {...base} />
  </Svg>
)

export const Instagram = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...base} />
    <circle cx="12" cy="12" r="3.8" {...base} />
    <circle cx="16.9" cy="7.1" r="1" fill="currentColor" stroke="none" />
  </Svg>
)

export const Whatsapp = (p) => (
  <Svg {...p}>
    <path
      d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.7Z"
      {...base}
    />
    <path
      d="M9 9.2c.3 2.1 2 3.9 4.2 4.3l1-1.1 1.8.8v1.2c0 .6-.6 1.1-1.3 1a7.6 7.6 0 0 1-6.6-6.5c-.1-.7.4-1.3 1-1.3h1.2l.8 1.8-1.1 1"
      {...base}
    />
  </Svg>
)

export const Mail = (p) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="3" {...base} />
    <path d="m4 7 8 6 8-6" {...base} />
  </Svg>
)

export const Tech = (p) => (
  <Svg {...p}>
    <rect x="7" y="7" width="10" height="10" rx="2.5" {...base} />
    <path
      d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"
      {...base}
    />
  </Svg>
)

export const Team = (p) => (
  <Svg {...p}>
    <circle cx="9.5" cy="9" r="3.2" {...base} />
    <path d="M3.5 19c0-3 2.7-5 6-5s6 2 6 5" {...base} />
    <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 14.4c1.9.7 3 2.2 3 4.1" {...base} />
  </Svg>
)

export const Calm = (p) => (
  <Svg {...p}>
    <path
      d="M4 15.5c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 2.8 2"
      {...base}
    />
    <path d="M12 12V6.5" {...base} />
    <circle cx="12" cy="4.5" r="1.8" {...base} />
  </Svg>
)

export const Smile = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.6" {...base} />
    <path d="M8.4 13.6a4.4 4.4 0 0 0 7.2 0" {...base} />
    <path d="M9.2 9.5h.01M14.8 9.5h.01" {...base} strokeWidth="2.2" />
  </Svg>
)

export const Seal = (p) => (
  <Svg {...p}>
    <path
      d="M12 3.2l2.2 1.6 2.7-.2.9 2.6 2.2 1.6-1 2.5 1 2.5-2.2 1.6-.9 2.6-2.7-.2L12 20.8l-2.2-1.6-2.7.2-.9-2.6L4 15.1l1-2.5-1-2.5 2.2-1.6.9-2.6 2.7.2L12 3.2Z"
      {...base}
    />
    <path d="m9.2 12.2 1.9 1.9 3.7-3.9" {...base} />
  </Svg>
)

export const Heart = (p) => (
  <Svg {...p}>
    <path
      d="M12 19.5s-7.2-4.4-7.2-9.1a3.9 3.9 0 0 1 7.2-2.2 3.9 3.9 0 0 1 7.2 2.2c0 4.7-7.2 9.1-7.2 9.1Z"
      {...base}
    />
  </Svg>
)

export const Sparkle = (p) => (
  <Svg {...p}>
    <path
      d="M12 3.5l1.7 4.8 4.8 1.7-4.8 1.7L12 16.5l-1.7-4.8L5.5 10l4.8-1.7L12 3.5Z"
      {...base}
    />
  </Svg>
)

export const Tooth = (p) => (
  <Svg {...p}>
    <path
      d="M12 3.8c1.6 0 2.4.9 4 .9 2 0 3.4 1.4 3.4 3.6 0 2.3-1 3.6-1.5 5.6-.4 1.7-.4 5.3-2 5.3-1.4 0-1.2-3.5-2.4-3.5-1 0-1 3.5-2.4 3.5-1.7 0-1.6-3.6-2-5.3-.5-2-1.6-3.3-1.6-5.6 0-2.2 1.4-3.6 3.4-3.6 1.6 0 2.5-.9 4.1-.9Z"
      {...base}
    />
  </Svg>
)

export const Shield = (p) => (
  <Svg {...p}>
    <path d="M12 3.6 19 6v5.4c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6l7-2.4Z" {...base} />
    <path d="m9.4 11.8 1.9 1.9 3.4-3.6" {...base} />
  </Svg>
)
