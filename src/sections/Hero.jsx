import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import WatchVisual from '../components/WatchVisual';
import { featuredProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { toman } from '../lib/format';

const HERO_IDS = ['orbit-chronograph', 'luna-rose', 'noir-royal'];

export default function Hero() {
  const { add } = useCart();
  const hero = useMemo(
    () => HERO_IDS.map((id) => featuredProducts.find((p) => p.id === id)).filter(Boolean),
    []
  );
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState(false);

  const product = hero[index];
  const next = hero[(index + 1) % hero.length];
  const [firstWord, ...restWords] = product.name.split(' ');
  const secondWord = restWords.join(' ');

  const cycle = () => {
    setIndex((i) => (i + 1) % hero.length);
    setAdded(false);
  };

  const addToCart = () => {
    add(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="relative px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="grain relative mx-auto max-w-[1500px] overflow-hidden rounded-[26px] bg-choco-700 px-6 pb-7 pt-24 text-cream sm:rounded-[38px] md:h-[min(calc(100svh-2.5rem),920px)] md:min-h-[660px] md:px-0 md:pb-0 md:pt-0">
        {/* curved cut-outs — the hourglass waist */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden sm:block">
          <div className="absolute left-[57%] top-[-36%] h-[58%] w-[52%] -translate-x-1/2 rounded-[50%] bg-sand" />
          <div className="absolute bottom-[-36%] left-[57%] h-[58%] w-[52%] -translate-x-1/2 rounded-[50%] bg-sand" />
          <div className="absolute left-[57%] top-1/2 h-[76%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,180,137,0.18),transparent_68%)]" />
        </div>

        <SiteHeader variant="hero" />

        {/* language switch */}
        <div className="absolute left-5 top-[44%] z-20 hidden flex-col items-center gap-3 text-[10px] tracking-[0.3em] text-cream/40 lg:flex">
          <span className="text-cream">FA</span>
          <span className="h-7 w-px bg-cream/20" />
          <span title="به‌زودی">EN</span>
        </div>

        {/* headline */}
        <div className="relative z-20 mt-8 md:absolute md:left-[7%] md:top-1/2 md:mt-0 md:w-fit md:max-w-[40%] md:-translate-y-1/2">
          <p className="flex items-center gap-3 text-[10px] tracking-[0.34em] text-cream/55">
            <span className="h-px w-8 bg-cream/30" />
            کالکشن ۱۴۰۵
          </p>

          <h1 className="mt-5">
            <span
              key={`${product.id}-first`}
              className="rise block text-[clamp(3.2rem,8.6vw,7.9rem)] font-black leading-[0.88] tracking-tight"
            >
              {firstWord}
            </span>
            <span
              key={`${product.id}-second`}
              className="rise delay-1 text-outline mt-2 block text-[clamp(2.1rem,5.7vw,5.4rem)] font-black leading-[1.05]"
            >
              {secondWord}
            </span>
          </h1>

          <p className="rise delay-2 num mt-7 text-[16px] font-medium text-cream">
            {toman(product.price)}
          </p>

          <p className="rise delay-3 mt-2 text-[12px] text-cream/55">{product.tagline}</p>
        </div>

        {/* the watch */}
        <div className="relative z-10 mx-auto mt-4 h-[44vh] min-h-[300px] w-full md:absolute md:left-[57%] md:top-1/2 md:mt-0 md:aspect-[1/2] md:h-auto md:min-h-0 md:w-[30%] md:-translate-x-1/2 md:-translate-y-1/2">
          <WatchVisual
            key={product.id}
            variant={product.variant}
            title={product.name}
            className="watch-in mx-auto h-full w-full"
          />
        </div>

        {/* product switcher — thumbnail card */}
        <button
          type="button"
          onClick={cycle}
          className="group absolute right-[6%] top-[41%] z-20 hidden w-[104px] rounded-[22px] border border-cream/20 bg-cream/5 p-2 backdrop-blur-sm transition-colors duration-500 hover:border-cream/50 md:block"
          aria-label={`نمایش ${next.name}`}
        >
          <div className="relative h-[104px] overflow-hidden rounded-[15px] bg-gradient-to-b from-cream/90 to-sand-200/80">
            <WatchVisual
              variant={next.variant}
              title={next.name}
              className="absolute left-1/2 top-1/2 h-[186px] w-auto -translate-x-1/2 -translate-y-1/2"
            />
          </div>
          <span className="mt-2 block px-1 pb-0.5 text-[8px] tracking-[0.18em] text-cream/55" dir="ltr">
            {next.en}
          </span>
        </button>

        {/* mobile product dots */}
        <div className="relative z-20 mt-4 flex items-center justify-center gap-2 md:hidden">
          {hero.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIndex(i);
                setAdded(false);
              }}
              aria-label={item.name}
              className={cnDot(i === index)}
            />
          ))}
        </div>

        {/* bottom row */}
        <div
          dir="ltr"
          className="relative z-20 mt-7 flex items-center justify-between gap-4 md:absolute md:inset-x-8 md:bottom-6 md:mt-0 lg:inset-x-10"
        >
          <a
            href="#collection"
            dir="rtl"
            className="hidden items-center gap-3 text-[10px] tracking-[0.3em] text-cream/55 transition-colors hover:text-cream md:flex"
          >
            کاوش
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none" aria-hidden="true">
              <path
                d="M6 1v17M1 13l5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={addToCart}
            dir="rtl"
            className="mx-auto flex items-center gap-2.5 rounded-full border border-cream/30 px-6 py-2.5 text-[11px] tracking-[0.2em] text-cream transition-all duration-500 hover:bg-cream hover:text-choco md:absolute md:left-1/2 md:mx-0 md:-translate-x-1/2 md:border-choco/35 md:text-choco/90 md:hover:border-choco md:hover:bg-choco md:hover:text-cream"
          >
            {added ? 'به سبد افزوده شد' : 'افزودن به سبد'}
          </button>

          <Link
            to="/shop"
            aria-label="رفتن به فروشگاه"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cream/25 text-cream transition-all duration-500 hover:bg-cream hover:text-choco"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M11 3L5 9l6 6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

const cnDot = (active) =>
  [
    'h-2 rounded-full transition-all duration-500',
    active ? 'w-6 bg-cream' : 'w-2 bg-cream/35',
  ].join(' ');
