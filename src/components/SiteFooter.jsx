import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';

export default function SiteFooter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
  };

  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-[32px] bg-choco-900 text-cream grain">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="text-2xl font-bold tracking-brand">VELORA</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/60">
            بوتیک ساعت‌های لوکس؛ گزیده‌ای از ساعت‌های مچی کلاسیک و مدرن که با دقت انتخاب
            شده‌اند تا سال‌ها همراه شما بمانند.
          </p>

          <form onSubmit={submit} className="mt-8 max-w-sm">
            <label htmlFor="newsletter" className="text-[11px] tracking-[0.24em] text-cream/40">
              خبرنامه‌ی ولورا
            </label>
            <div className="mt-3 flex items-center gap-2 border-b border-cream/20 pb-2">
              <input
                id="newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSent(false);
                }}
                placeholder="نشانی ایمیل شما"
                className="w-full bg-transparent text-sm text-cream outline-none placeholder:text-cream/30"
              />
              <button
                type="submit"
                className="shrink-0 text-[12px] font-medium text-gold transition-opacity hover:opacity-70"
              >
                عضویت
              </button>
            </div>
            <p className="mt-2 h-4 text-[11px] text-gold/80">
              {sent ? 'عضویت شما ثبت شد. سپاسگزاریم.' : ''}
            </p>
          </form>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] tracking-[0.24em] text-cream/40">کالکشن‌ها</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/shop?category=${c.slug}`}
                  className="transition-colors hover:text-gold"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] tracking-[0.24em] text-cream/40">ولورا</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li>
              <Link to="/about" className="transition-colors hover:text-gold">
                درباره‌ی ما
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-gold">
                تماس با ما
              </Link>
            </li>
            <li>
              <Link to="/shop" className="transition-colors hover:text-gold">
                همه‌ی ساعت‌ها
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[11px] tracking-[0.24em] text-cream/40">پشتیبانی</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/70">
            <li>ارسال بیمه‌شده</li>
            <li>گارانتی ۲۴ ماهه</li>
            <li>بازگشت تا ۷ روز</li>
            <li dir="ltr" className="text-left md:text-right">
              ۰۲۱ - ۹۱۰۰ ۲۲۰۰
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-[11px] text-cream/35 sm:flex-row">
          <span>© ۱۴۰۵ ولورا — تمامی حقوق محفوظ است.</span>
          <span className="tracking-[0.2em]">CRAFTED IN TEHRAN</span>
        </div>
      </div>
    </footer>
  );
}
