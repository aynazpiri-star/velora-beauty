import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { featuredProducts } from '../data/products';

export default function FeaturedCollection() {
  return (
    <section id="collection" className="shell mt-20 scroll-mt-24 md:mt-28">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">کالکشن زمستان</p>
          <h2 className="mt-3 text-[26px] font-bold leading-tight sm:text-4xl">منتخبِ این فصل</h2>
        </div>
        <Link
          to="/shop"
          className="link-underline hidden shrink-0 items-center gap-2 pb-1 text-[12px] font-medium sm:flex"
        >
          همه‌ی ساعت‌ها
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
            <path
              d="M15 5H1M1 5l4-4M1 5l4 4"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>

      <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i === 0} />
        ))}
      </div>

      <Link
        to="/shop"
        className="btn-ghost mt-10 w-full sm:hidden"
      >
        همه‌ی ساعت‌ها
      </Link>
    </section>
  );
}
