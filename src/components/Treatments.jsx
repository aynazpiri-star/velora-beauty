import { useMemo, useRef, useState } from 'react';
import { treatments } from '../data/content';
import { ArrowLeft, ArrowRight } from './icons';

export default function Treatments({ onBook }) {
  const trackRef = useRef(null);
  // Visual order matches the reference: the cosmetic card sits closest to the intro.
  const list = useMemo(() => [...treatments].reverse(), []);
  const [order, setOrder] = useState(() => list.map((_, i) => i));
  const [shifting, setShifting] = useState(false);

  const step = (dir) => {
    const el = trackRef.current;
    if (!el) return;

    const overflow = el.scrollWidth - el.clientWidth > 8;
    if (overflow) {
      const card = el.querySelector('.card');
      const width = card ? card.getBoundingClientRect().width + 12 : 240;
      el.scrollBy({ left: dir > 0 ? -width : width, behavior: 'smooth' });
      return;
    }

    setShifting(true);
    setOrder((prev) =>
      dir > 0
        ? [...prev.slice(1), prev[0]]
        : [prev[prev.length - 1], ...prev.slice(0, -1)]
    );
    window.setTimeout(() => setShifting(false), 420);
  };

  return (
    <section className="treatments" id="treatments" aria-labelledby="treatments-title">
      <span className="treatments__blob" aria-hidden="true" />
      <span className="treatments__glow" aria-hidden="true" />

      <div className="treatments__top">
        <div className="sec-label sec-label--light">
          <span className="sec-label__num">۰۲</span>
          <span className="sec-label__rule" />
          <span>درمان‌های ما</span>
        </div>
        <div className="treatments__nav">
          <button
            type="button"
            className="round-btn"
            aria-label="درمان قبلی"
            onClick={() => step(-1)}
          >
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="round-btn"
            aria-label="درمان بعدی"
            onClick={() => step(1)}
          >
            <ArrowLeft size={16} />
          </button>
        </div>
      </div>

      <div className="treatments__body">
        <div className="treatments__intro" data-reveal>
          <h2 id="treatments-title">
            راهکارهایی برای
            <br />
            هر نیاز شما.
          </h2>
          <p>
            از پیشگیری تا زیبایی، مسیری شخصی‌سازی‌شده برای سلامت و زیبایی دندان‌های شما.
          </p>
          <button type="button" className="btn btn--sand" onClick={() => onBook()}>
            مشاهده همه درمان‌ها
            <span className="btn__circle">
              <ArrowLeft size={14} />
            </span>
          </button>
        </div>

        <div
          className={`cards${shifting ? ' is-shifting' : ''}`}
          ref={trackRef}
          aria-live="polite"
        >
          {order.map((index) => {
            const item = list[index];
            return (
              <article className="card" key={item.id} data-reveal>
                <div className="card__media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <h3>{item.title}</h3>
                <ul>
                  {item.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="card__go"
                  aria-label={`رزرو ${item.title}`}
                  onClick={() => onBook(item.title)}
                >
                  <ArrowLeft size={15} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
