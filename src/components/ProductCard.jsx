import { Link } from 'react-router-dom'
import { toman } from '../lib/format.js'

export default function ProductCard({ product }) {
  return (
    <article className="group flex flex-col border border-[var(--line)] transition-colors duration-500 hover:border-rose/45">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover opacity-90 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] group-hover:opacity-100"
        />
        {product.badge && (
          <span className="absolute end-3 top-3 border border-[var(--line)] bg-[#0B0709]/70 px-2.5 py-[2px] text-[10px] text-ivory/85 backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="title-naskh text-[16px] leading-[1.7] text-ivory/95">{product.name}</h3>
        <p className="mt-1 text-[11px] leading-relaxed text-ivory/40">{product.ingredients}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-[11.5px] text-pink">از {toman(product.price)}</span>
          <span className="text-[10.5px] text-ivory/40 transition-colors group-hover:text-pink">مشاهده</span>
        </div>
      </div>
    </article>
  )
}
