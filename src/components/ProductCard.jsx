import { Link } from 'react-router-dom';
import WatchVisual from './WatchVisual';
import { categoryTitle } from '../data/products';
import { faNum } from '../lib/format';

export default function ProductCard({ product, priority = false }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-gradient-to-b from-cream via-sand-100 to-sand-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.65),transparent_62%)]" />
        <WatchVisual
          variant={product.variant}
          title={product.name}
          className="absolute left-1/2 top-1/2 h-[132%] w-auto -translate-x-1/2 -translate-y-[47%] transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute right-4 top-4 rounded-full bg-white/55 px-3 py-1 text-[10px] tracking-[0.18em] text-choco/70 backdrop-blur-sm">
          {categoryTitle(product.category)}
        </span>
        <span className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-choco/90 py-2.5 text-center text-[11px] font-medium tracking-[0.16em] text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          مشاهده‌ی ساعت
        </span>
        {priority && (
          <span className="absolute left-4 top-4 rounded-full bg-choco px-3 py-1 text-[10px] tracking-[0.14em] text-cream">
            منتخب
          </span>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-medium text-choco">{product.name}</h3>
          <p className="mt-1 text-[10px] tracking-[0.22em] text-choco/40" dir="ltr">
            {product.en}
          </p>
        </div>
        <p className="num shrink-0 text-sm text-choco/80">
          {faNum(product.price)}
          <span className="mr-1 text-[10px] text-choco/45">تومان</span>
        </p>
      </div>
    </Link>
  );
}
