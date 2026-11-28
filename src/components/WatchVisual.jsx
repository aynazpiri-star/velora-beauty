import { useId } from 'react';

/**
 * Hand-drawn luxury wristwatch. Pure SVG so it stays crisp at any size and
 * needs no photography.
 */
const PALETTES = {
  gold: {
    case: ['#fdf4e4', '#e8c496', '#a8783f', '#f6dfb8'],
    strap: ['#f9ead0', '#d2ab7b', '#a5773f'],
    dial: ['#4a332c', '#170e0b'],
    hand: '#f8e9cd',
    accent: '#e4c28f',
    text: '#efdcbc',
  },
  silver: {
    case: ['#ffffff', '#e2e8ee', '#8f9ba7', '#f1f5f8'],
    strap: ['#f4f7fa', '#c7d0d8', '#98a4af'],
    dial: ['#263646', '#0a1118'],
    hand: '#eef3f8',
    accent: '#cbd5de',
    text: '#dfe7ee',
  },
  rose: {
    case: ['#fff1e8', '#f2c8b1', '#b07a5e', '#f9dac9'],
    strap: ['#fce8db', '#e1b39b', '#b07a5e'],
    dial: ['#372221', '#150c0c'],
    hand: '#fce9da',
    accent: '#eabfa6',
    text: '#f2d8c6',
  },
  black: {
    case: ['#71717a', '#3d3d44', '#15151a', '#50505a'],
    strap: ['#42424a', '#202026', '#0d0d10'],
    dial: ['#1c1c21', '#06060a'],
    hand: '#f2f1ea',
    accent: '#d6b26c',
    text: '#d3d1c8',
  },
};

const HOURS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const CARDINALS = [0, 3, 6, 9];

export default function WatchVisual({
  variant = 'gold',
  className = '',
  title = 'ساعت مچی ولورا',
  floating = false,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = PALETTES[variant] ?? PALETTES.gold;
  const ref = (name) => `url(#${uid}-${name})`;

  const strapLinks = (fromY, toY, wFrom, wTo) => {
    const count = 9;
    const step = (toY - fromY) / count;
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const w = wFrom + (wTo - wFrom) * t;
      const y = fromY + i * step;
      return (
        <g key={`${fromY}-${i}`}>
          <rect
            x={160 - w / 2}
            y={y}
            width={w}
            height={step - 2.4}
            rx={6}
            fill={ref('strap')}
            stroke="#2b1c18"
            strokeOpacity="0.12"
            strokeWidth="0.8"
          />
          <rect
            x={160 - w / 2 + 2}
            y={y + 1.4}
            width={w - 4}
            height={2}
            rx={1}
            fill="#ffffff"
            opacity="0.3"
          />
        </g>
      );
    });
  };

  return (
    <svg
      viewBox="0 0 320 640"
      className={`${floating ? 'floaty' : ''} ${className}`}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${uid}-case`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={p.case[0]} />
          <stop offset="34%" stopColor={p.case[1]} />
          <stop offset="68%" stopColor={p.case[2]} />
          <stop offset="100%" stopColor={p.case[3]} />
        </linearGradient>
        <linearGradient id={`${uid}-strap`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor={p.strap[0]} />
          <stop offset="38%" stopColor={p.strap[1]} />
          <stop offset="62%" stopColor={p.strap[2]} />
          <stop offset="100%" stopColor={p.strap[1]} />
        </linearGradient>
        <linearGradient id={`${uid}-hand`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.hand} />
          <stop offset="100%" stopColor={p.accent} />
        </linearGradient>
        <radialGradient id={`${uid}-dial`} cx="0.36" cy="0.26" r="0.9">
          <stop offset="0%" stopColor={p.dial[0]} />
          <stop offset="62%" stopColor={p.dial[0]} />
          <stop offset="100%" stopColor={p.dial[1]} />
        </radialGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-shadow`} x="-40%" y="-20%" width="180%" height="150%">
          <feDropShadow
            dx="0"
            dy="16"
            stdDeviation="17"
            floodColor="#1a0f0c"
            floodOpacity="0.42"
          />
        </filter>
        <clipPath id={`${uid}-dialClip`}>
          <circle cx="160" cy="320" r="92" />
        </clipPath>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        {/* bracelet */}
        {strapLinks(0, 268, 78, 94)}
        {strapLinks(372, 640, 94, 78)}

        {/* lugs */}
        {[
          [123, 200],
          [171, 200],
          [123, 396],
          [171, 396],
        ].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x} ${y} h26 l5 56 h-36 z`}
            fill={ref('case')}
            stroke="#2b1c18"
            strokeOpacity="0.15"
            strokeWidth="0.8"
          />
        ))}

        {/* crown + pushers */}
        <rect x="258" y="308" width="17" height="24" rx="5" fill={ref('case')} />
        <rect x="258" y="283" width="12" height="14" rx="4" fill={ref('case')} />
        <rect x="258" y="343" width="12" height="14" rx="4" fill={ref('case')} />
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={261 + i * 4}
            y1="310"
            x2={261 + i * 4}
            y2="330"
            stroke="#2b1c18"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        ))}

        {/* case */}
        <circle cx="160" cy="320" r="104" fill={ref('case')} />
        <circle
          cx="160"
          cy="320"
          r="103"
          fill="none"
          stroke="#2b1c18"
          strokeOpacity="0.2"
          strokeWidth="1.4"
        />
        {/* bezel fluting */}
        {Array.from({ length: 64 }, (_, i) => {
          const a = (i * 360) / 64;
          const rad = (a * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={160 + Math.sin(rad) * 96}
              y1={320 - Math.cos(rad) * 96}
              x2={160 + Math.sin(rad) * 102}
              y2={320 - Math.cos(rad) * 102}
              stroke="#2b1c18"
              strokeOpacity="0.14"
              strokeWidth="1.1"
            />
          );
        })}
        <circle
          cx="160"
          cy="320"
          r="94.5"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="2"
        />

        {/* dial */}
        <circle cx="160" cy="320" r="92" fill={ref('dial')} />
        <g clipPath={`url(#${uid}-dialClip)`}>
          {/* sunburst */}
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i * 5 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={160 + Math.sin(a) * 18}
                y1={320 - Math.cos(a) * 18}
                x2={160 + Math.sin(a) * 92}
                y2={320 - Math.cos(a) * 92}
                stroke="#ffffff"
                strokeOpacity="0.05"
                strokeWidth="1.6"
              />
            );
          })}

          {/* minute track */}
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i * 6 * Math.PI) / 180;
            const major = i % 5 === 0;
            return (
              <line
                key={i}
                x1={160 + Math.sin(a) * (major ? 80 : 84)}
                y1={320 - Math.cos(a) * (major ? 80 : 84)}
                x2={160 + Math.sin(a) * 88}
                y2={320 - Math.cos(a) * 88}
                stroke="#ffffff"
                strokeOpacity={major ? 0.4 : 0.18}
                strokeWidth={major ? 1.6 : 0.8}
              />
            );
          })}

          {/* hour indices */}
          {HOURS.filter((h) => h !== 3).map((h) => {
            const a = (h * 30 * Math.PI) / 180;
            const cardinal = CARDINALS.includes(h);
            const r1 = cardinal ? 60 : 64;
            const r2 = 78;
            return (
              <line
                key={h}
                x1={160 + Math.sin(a) * r1}
                y1={320 - Math.cos(a) * r1}
                x2={160 + Math.sin(a) * r2}
                y2={320 - Math.cos(a) * r2}
                stroke={ref('case')}
                strokeWidth={cardinal ? 4.5 : 2.6}
                strokeLinecap="round"
              />
            );
          })}

          {/* diamond markers */}
          {HOURS.filter((h) => !CARDINALS.includes(h) && h !== 3).map((h) => {
            const a = (h * 30 * Math.PI) / 180;
            const x = 160 + Math.sin(a) * 70;
            const y = 320 - Math.cos(a) * 70;
            return (
              <g key={`d-${h}`}>
                <rect
                  x={x - 3.4}
                  y={y - 3.4}
                  width="6.8"
                  height="6.8"
                  transform={`rotate(45 ${x} ${y})`}
                  fill="#fdfaf4"
                  opacity="0.92"
                />
                <rect
                  x={x - 1.4}
                  y={y - 1.4}
                  width="2.8"
                  height="2.8"
                  transform={`rotate(45 ${x} ${y})`}
                  fill="#ffffff"
                />
              </g>
            );
          })}

          {/* date window */}
          <g>
            <rect
              x="211"
              y="310"
              width="27"
              height="20"
              rx="4"
              fill="#f7f1e6"
              stroke="#2b1c18"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
            <text
              x="224.5"
              y="324.5"
              textAnchor="middle"
              fontFamily="Vazirmatn, sans-serif"
              fontSize="11"
              fontWeight="700"
              fill="#2b1c18"
            >
              ۲۸
            </text>
          </g>

          {/* sub dials */}
          {[
            [124, 353],
            [196, 353],
          ].map(([cx, cy], i) => (
            <g key={`sub-${i}`}>
              <circle
                cx={cx}
                cy={cy}
                r="17"
                fill="#000000"
                fillOpacity="0.22"
                stroke={ref('case')}
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              {Array.from({ length: 8 }, (_, k) => {
                const a = (k * 45 * Math.PI) / 180;
                return (
                  <line
                    key={k}
                    x1={cx + Math.sin(a) * 12}
                    y1={cy - Math.cos(a) * 12}
                    x2={cx + Math.sin(a) * 15}
                    y2={cy - Math.cos(a) * 15}
                    stroke="#ffffff"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />
                );
              })}
              <line
                x1={cx}
                y1={cy}
                x2={cx + 9}
                y2={cy - 6}
                stroke={p.accent}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* dial text */}
          <text
            x="160"
            y="282"
            textAnchor="middle"
            fontFamily="Vazirmatn, sans-serif"
            fontSize="12.5"
            fontWeight="700"
            letterSpacing="4"
            fill={p.text}
          >
            VELORA
          </text>
          <text
            x="160"
            y="296"
            textAnchor="middle"
            fontFamily="Vazirmatn, sans-serif"
            fontSize="5.4"
            letterSpacing="2.4"
            fill={p.text}
            opacity="0.7"
          >
            CHRONOGRAPH
          </text>
          <text
            x="160"
            y="368"
            textAnchor="middle"
            fontFamily="Vazirmatn, sans-serif"
            fontSize="5"
            letterSpacing="2.2"
            fill={p.text}
            opacity="0.55"
          >
            AUTOMATIC
          </text>

          {/* hands */}
          <g transform="rotate(-62 160 320)">
            <rect
              x="156.5"
              y="272"
              width="7"
              height="50"
              rx="3.5"
              fill={ref('hand')}
              stroke="#2b1c18"
              strokeOpacity="0.2"
              strokeWidth="0.6"
            />
          </g>
          <g transform="rotate(64 160 320)">
            <rect
              x="157.6"
              y="246"
              width="4.8"
              height="76"
              rx="2.4"
              fill={ref('hand')}
              stroke="#2b1c18"
              strokeOpacity="0.2"
              strokeWidth="0.6"
            />
          </g>
          <g transform="rotate(198 160 320)">
            <rect x="159.1" y="250" width="1.8" height="112" rx="0.9" fill={p.accent} />
            <circle cx="160" cy="352" r="4.2" fill={p.accent} />
          </g>
          <circle cx="160" cy="320" r="7.5" fill={ref('case')} />
          <circle cx="160" cy="320" r="3" fill={p.dial[1]} />

          {/* crystal */}
          <ellipse cx="122" cy="252" rx="86" ry="58" fill={ref('glow')} opacity="0.5" />
          <path d="M40 306 L206 120 L252 152 L86 338 Z" fill="#ffffff" opacity="0.045" />
          <path
            d="M104 236 A 84 84 0 0 1 196 214"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.16"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
        <circle
          cx="160"
          cy="320"
          r="92"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}
