import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/content';
import { faNumber } from '../lib/persian';
import { ArrowLeft, iconMap } from './icons';

function Stat({ item }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const Icon = iconMap[item.icon];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(item.value);
      return;
    }

    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1500;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(item.value * eased));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [item.value]);

  return (
    <div className="stat" ref={ref}>
      <span className="stat__ic">
        <Icon size={24} />
      </span>
      <span className="stat__body">
        <span className="stat__num">
          {item.prefix}
          {faNumber(value)}
          {item.suffix}
        </span>
        <span className="stat__label">{item.label}</span>
      </span>
    </div>
  );
}

export default function StatsBar({ onBook }) {
  return (
    <div className="stats">
      <div className="stats__cta">
        <div className="stats__cta-text">
          <h3>برای نوبت ویزیت خود آماده‌اید؟</h3>
          <p>همین حالا وقت خود را رزرو کنید و اولین قدم را برای لبخندی سالم‌تر بردارید.</p>
        </div>
        <button type="button" className="stats__go" onClick={onBook} aria-label="رزرو وقت ملاقات">
          <ArrowLeft size={18} />
        </button>
      </div>

      <div className="stats__list">
        {stats.map((item) => (
          <Stat key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
