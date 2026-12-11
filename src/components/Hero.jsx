import { useEffect, useRef, useState } from 'react';
import { slides } from '../data/content';
import { toPersianDigits } from '../lib/persian';
import { ArrowLeft, Play } from './icons';

export default function Hero({ onBook, onTour }) {
  const [active, setActive] = useState(0);
  const photoRef = useRef(null);
  const slide = slides[active];

  const nextSlide = () => setActive((i) => (i + 1) % slides.length);

  useEffect(() => {
    const el = photoRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = Math.min(window.scrollY, 900);
        el.style.transform = `translate3d(0, ${y * 0.07}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" id="home" aria-label="کلینیک دندانپزشکی یو.مد">
      <div className="hero__photo" ref={photoRef}>
        <img
          src="/images/hero.webp"
          alt="زن جوان در حال لبخند زدن، تصویر شاخص کلینیک دندانپزشکی یو.مد"
          fetchpriority="high"
        />
      </div>
      <div className="hero__halo" aria-hidden="true" />
      <div className="hero__halo hero__halo--sm" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy" key={active}>
          <h1 className="hero__title">
            {slide.title.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </h1>
          <p className="hero__lead">{slide.text}</p>
          <div className="hero__actions">
            <button type="button" className="btn btn--solid" onClick={onBook}>
              رزرو وقت ملاقات
            </button>
            <a className="btn btn--ghost" href="#clinic">
              مشاهده کلینیک
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hero__orb"
        onClick={nextSlide}
        aria-label="اسلاید بعدی"
      >
        <span className="hero__orb-text">یک رویکرد شخصی‌سازی‌شده برای لبخند شما</span>
        <span className="hero__orb-btn">
          <ArrowLeft size={17} />
        </span>
      </button>

      <button type="button" className="hero__video" onClick={onTour}>
        <img src="/images/video-thumb.webp" alt="نمایی از فضای کلینیک" />
        <span className="hero__video-text">
          تور کلینیک
          <br />
          ما
        </span>
        <span className="hero__play">
          <Play size={13} />
        </span>
      </button>

      <div className="hero__dots" role="tablist" aria-label="اسلایدهای هیرو">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`اسلاید ${i + 1}`}
            className={`hero__dot${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{toPersianDigits(String(i + 1).padStart(2, '0'))}</span>
            <span className="hero__dot-rule" />
          </button>
        ))}
      </div>
    </section>
  );
}
