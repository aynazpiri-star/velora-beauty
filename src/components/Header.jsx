import { useEffect, useState } from 'react';
import Brand from './Brand';
import { Close, Menu, Phone } from './icons';
import { contact, navLinks } from '../data/content';
import { toPersianDigits } from '../lib/persian';

export default function Header({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen);
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const go = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    window.setTimeout(() => {
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <>
      <header className={`hdr${scrolled ? ' is-scrolled' : ''}`}>
        <div className="hdr__inner">
          <Brand />

          <nav className="hdr__nav" aria-label="ناوبری اصلی">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hdr__actions">
            <button type="button" className="hdr__cta" onClick={onBook}>
              درخواست وقت ملاقات
            </button>
            <button
              type="button"
              className="hdr__burger"
              aria-label="باز کردن منو"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`menu${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="منوی سایت"
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="menu__scrim"
          aria-label="بستن منو"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />
        <div className="menu__panel">
          <div className="menu__head">
            <Brand />
            <button
              type="button"
              className="menu__close"
              aria-label="بستن منو"
              onClick={() => setMenuOpen(false)}
            >
              <Close size={18} />
            </button>
          </div>

          <nav className="menu__nav" aria-label="ناوبری موبایل">
            {navLinks.map((item, i) => (
              <button
                key={item.href}
                type="button"
                style={{ '--i': i }}
                onClick={() => go(item.href)}
              >
                <span>{item.label}</span>
                <span className="menu__num">
                  {toPersianDigits(String(i + 1).padStart(2, '0'))}
                </span>
              </button>
            ))}
          </nav>

          <div className="menu__foot">
            <button type="button" className="btn btn--solid" onClick={() => { setMenuOpen(false); onBook(); }}>
              رزرو وقت ملاقات
            </button>
            <a className="menu__phone" href={contact.phoneHref}>
              <Phone size={15} />
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
