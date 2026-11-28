import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';
import { faNum } from '../lib/format';

const SORTS = [
  { value: 'featured', label: 'منتخب' },
  { value: 'cheap', label: 'ارزان‌ترین' },
  { value: 'expensive', label: 'گران‌ترین' },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const active = params.get('category') ?? 'all';
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    let out = products.filter((p) => active === 'all' || p.category === active);
    const q = query.trim().toLowerCase();
    if (q) {
      out = out.filter(
        (p) =>
          p.name.includes(q) ||
          p.en.toLowerCase().includes(q) ||
          p.tagline.includes(q)
      );
    }
    if (sort === 'cheap') out = [...out].sort((a, b) => a.price - b.price);
    if (sort === 'expensive') out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [active, sort, query]);

  const activeTitle =
    active === 'all' ? 'همه‌ی ساعت‌ها' : categories.find((c) => c.slug === active)?.title;

  return (
    <PageLayout>
      <section className="shell pt-12 md:pt-16">
        <div className="flex flex-col gap-6 border-b border-choco/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">فروشگاه ولورا</p>
            <h1 className="mt-3 text-[30px] font-bold leading-tight sm:text-[40px]">
              {activeTitle}
            </h1>
            <p className="mt-3 text-[12px] text-choco/50 num">
              {faNum(list.length)} قطعه در دسترس
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی مدل…"
                aria-label="جستجوی ساعت"
                className="field !w-full !rounded-full !py-3 pr-11 text-[12px] sm:!w-64"
              />
              <svg
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-choco/40"
                width="16"
                height="16"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
                <path d="M12.5 12.5L17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>

            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value, 'featured')}
              aria-label="ترتیب نمایش"
              className="field !w-full !rounded-full !py-3 text-[12px] sm:!w-40"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setParam('category', 'all', 'all')}
            className={chip(active === 'all')}
          >
            همه
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setParam('category', c.slug, 'all')}
              className={chip(active === c.slug)}
            >
              {c.title}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-lg font-medium">چیزی پیدا نشد</p>
            <p className="mt-2 text-[13px] text-choco/50">
              عبارت دیگری را امتحان کنید یا فیلترها را بردارید.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setParams(new URLSearchParams(), { replace: true });
              }}
              className="btn-ghost mt-7"
            >
              حذف فیلترها
            </button>
          </div>
        ) : (
          <div className="mt-9 grid gap-x-6 gap-y-10 pb-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </PageLayout>
  );
}

const chip = (active) =>
  [
    'shrink-0 rounded-full border px-5 py-2.5 text-[12px] transition-all duration-300',
    active
      ? 'border-choco bg-choco text-cream'
      : 'border-choco/15 text-choco/65 hover:border-choco/40 hover:text-choco',
  ].join(' ');
