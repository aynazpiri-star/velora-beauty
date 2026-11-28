import { Link } from 'react-router-dom';
import WatchVisual from '../components/WatchVisual';
import { categories } from '../data/products';

export default function CategoryTiles() {
  return (
    <section className="shell mt-20 md:mt-28">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">دسته‌بندی‌ها</p>
          <h2 className="mt-3 text-[26px] font-bold leading-tight sm:text-4xl">
            برای هر مچ، یک روایت
          </h2>
        </div>
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/shop?category=${category.slug}`}
            className="group relative h-[300px] overflow-hidden rounded-[26px] bg-choco-700 text-cream"
          >
            <WatchVisual
              variant={category.variant}
              title={category.title}
              className="absolute left-1/2 top-1/2 h-[132%] w-auto -translate-x-1/2 -translate-y-[42%] opacity-95 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-choco-900/85 via-choco-900/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[17px] font-bold">{category.title}</p>
                <p className="mt-1 text-[11px] text-cream/60">{category.subtitle}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/30 transition-colors duration-500 group-hover:bg-cream group-hover:text-choco">
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M11 3L5 9l6 6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
