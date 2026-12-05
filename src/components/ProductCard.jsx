import { Link } from 'react-router-dom'
import { toman } from '../lib/format.js'

export default function ProductCard({ product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden border border-[var(--line)] bg-[#100a0d] transition-colors duration-500 hover:border-rose/40">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0709]/75 via-transparent to-transparent" />
        {product.badge && (
          <span className="absolute end-4 top-4 border border-[#4b1a29] bg-[#3a1220]/90 px-3 py-[3px] text-[10.5px] text-ivory/85">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="title-naskh text-[19px] text-ivory/95">{product.name}</h3>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ivory/40">{product.ingredients}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[var(--line-soft)] pt-3.5">
            <span className="text-[12.5px] text-pink">از {toman(product.price)}</span>
            <Link
              to={`/product/${product.slug}`}
              className="text-[11px] text-ivory/50 transition-colors hover:text-pink"
            >
              مشاهده دسته‌گل
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
