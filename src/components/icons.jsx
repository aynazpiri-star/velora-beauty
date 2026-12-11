const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export const ArrowLeft = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const ArrowRight = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const Play = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
  </svg>
);

export const Menu = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base} strokeWidth={1.6}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h11" />
  </svg>
);

export const Close = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base} strokeWidth={1.6}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

export const Tooth = ({ size = 26 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M12 5.5c-1.6-1.2-3-1.8-4.4-1.5C5.6 4.4 4.4 6 4.4 8.2c0 1.7.4 3 .9 4.6.4 1.3.5 2.4.7 3.9.2 1.6.6 2.8 1.5 2.8 1 0 1.2-1.4 1.5-3 .3-1.6.6-2.6 1.9-2.6s1.6 1 1.9 2.6c.3 1.6.5 3 1.5 3 .9 0 1.3-1.2 1.5-2.8.2-1.5.3-2.6.7-3.9.5-1.6.9-2.9.9-4.6 0-2.2-1.2-3.8-3.2-4.2-1.4-.3-2.8.3-4.4 1.5Z" />
  </svg>
);

export const Shield = ({ size = 26 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M12 3.2 5.2 6v5.6c0 4 2.8 7.4 6.8 9.2 4-1.8 6.8-5.2 6.8-9.2V6L12 3.2Z" />
    <path d="m9 12 2.1 2.1L15.4 10" />
  </svg>
);

export const Clock = ({ size = 26 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M12 7.6V12l3 1.8" />
  </svg>
);

export const Tech = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M12 3.4l1.9 4.1 4.5.6-3.3 3.2.8 4.5-3.9-2.2-3.9 2.2.8-4.5L5.6 8.1l4.5-.6L12 3.4Z" />
    <path d="M12 17.4V21" />
    <path d="M7.4 19.4 9 17.8" />
    <path d="M16.6 19.4 15 17.8" />
  </svg>
);

export const Team = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <circle cx="9.6" cy="8.6" r="3" />
    <path d="M3.8 19c0-3 2.6-5.2 5.8-5.2s5.8 2.2 5.8 5.2" />
    <path d="M16.2 6.1a2.8 2.8 0 0 1 0 5.4" />
    <path d="M17.4 14.2c1.8.6 3 2.2 3 4.3" />
  </svg>
);

export const Calm = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M4 11.2 12 4.6l8 6.6" />
    <path d="M6.2 12.4V19h11.6v-6.6" />
    <path d="M10.4 19v-3.4h3.2V19" />
  </svg>
);

export const Phone = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M6.2 3.6h2.9l1.4 3.5-1.9 1.4a11 11 0 0 0 5 5l1.4-1.9 3.5 1.4v2.9c0 1-.8 1.9-1.9 1.9A15.5 15.5 0 0 1 4.3 5.5c0-1 .9-1.9 1.9-1.9Z" />
  </svg>
);

export const Pin = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <path d="M12 21s6.4-5.6 6.4-10.2A6.4 6.4 0 0 0 5.6 10.8C5.6 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.6" r="2.3" />
  </svg>
);

export const Instagram = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.6" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const Calendar = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base}>
    <rect x="4" y="5.6" width="16" height="14.4" rx="3" />
    <path d="M4 10.2h16" />
    <path d="M8.4 3.6v3.4M15.6 3.6v3.4" />
  </svg>
);

export const Check = ({ size = 26 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base} strokeWidth={1.6}>
    <path d="m5 12.6 4.4 4.4L19 7.4" />
  </svg>
);

export const ChevronRight = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base} strokeWidth={1.6}>
    <path d="m9.5 6 6 6-6 6" />
  </svg>
);

export const ChevronLeft = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...base} strokeWidth={1.6}>
    <path d="m14.5 6-6 6 6 6" />
  </svg>
);

export const iconMap = {
  tooth: Tooth,
  shield: Shield,
  clock: Clock,
  tech: Tech,
  team: Team,
  calm: Calm,
};
