import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { faNum } from '../lib/format';

const NAV = [
  { to: '/shop', label: 'فروشگاه' },
  { to: '/shop?category=classic', label: 'کالکشن' },
];

function Burger({ open = false }) {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
      {open ? (
        <path d="M2 1L20 13M20 1L2 13" stroke="currentColor" strokeWidth="1.6" />
      ) : (
        <>
          <path d="M0 1h22" stroke="currentColor" strokeWidth="1.4" />
          <path d="M0 7h22" stroke="currentColor" strokeWidth="1.4" />
          <path d="M0 13h22" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

export default function SiteHeader({ variant = 'page' }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const dark = variant === 'hero';
  const wrapper = dark
    ? 'absolute inset-x-0 top-0 z-30 text-cream'
    : 'sticky top-0 z-40 border-b border-choco/10 bg-sand/85 text-choco backdrop-blur-md';

  return (
    <header className={wrapper}>
      <div className="shell flex items-center justify-between gap-6 py-4 sm:py-5" dir="ltr">
        <div className="flex items-center gap-7">
          <Link
            to="/"
            className="text-[17px] font-bold tracking-brand transition-opacity hover:opacity-70"
          >
            VELORA
          </Link>
          <nav className="hidden items-center gap-6 text-[12px] font-medium lg:flex" dir="rtl">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="link-underline text-current/80 transition-colors hover:text-current"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-5" dir="rtl">
          <Link
            to="/cart"
            className="link-underline text-[12px] font-medium transition-opacity hover:opacity-70"
          >
            سبد خرید ({faNum(count)})
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن منو"
            className="flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-60"
          >
            <Burger />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-choco-900 text-cream">
          <div className="shell flex items-center justify-between py-4 sm:py-5" dir="ltr">
            <Link to="/" className="text-[17px] font-bold tracking-brand">
              VELORA
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
              className="flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-60"
            >
              <Burger open />
            </button>
          </div>

          <nav className="shell flex flex-1 flex-col justify-center gap-1">
            {[
              { to: '/', label: 'خانه' },
              { to: '/shop', label: 'فروشگاه' },
              { to: '/about', label: 'درباره‌ی ولورا' },
              { to: '/contact', label: 'تماس با ما' },
              { to: '/cart', label: 'سبد خرید' },
            ].map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-baseline gap-4 border-b border-cream/10 py-4 text-2xl font-medium transition-colors hover:text-gold sm:text-4xl"
              >
                <span className="text-[10px] tracking-[0.3em] text-cream/35">
                  ۰{faNum(i + 1).replace('۰', '')}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="shell flex items-center justify-between py-8 text-[11px] tracking-[0.2em] text-cream/45">
            <span>TEHRAN — MILAN</span>
            <span dir="ltr">hello@velora.store</span>
          </div>
        </div>
      )}
    </header>
  );
}
