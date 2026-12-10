import { useCart } from '../context/CartContext'
import { toman } from '../lib/format'
import { Plus, Sparkle } from './icons'

export default function ProductCard({ product, onOpen, delay = 0 }) {
  const { add } = useCart()

  return (
    <div className="cardwrap" style={{ animationDelay: `${delay}ms` }}>
      <article className="card">
        <div
          className="card__stage"
          role="button"
          tabIndex={0}
          aria-label={`مشاهده ${product.name}`}
          onClick={() => onOpen(product)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpen(product)
            }
          }}
        >
          {product.badge && (
            <span className={`card__badge ${product.badge === 'جدید' ? 'card__badge--new' : ''}`}>
              <Sparkle />
              {product.badge}
            </span>
          )}
          <img className="card__img" src={product.img} alt={product.name} loading="lazy" />
          <button
            className="card__add"
            aria-label={`افزودن ${product.name} به سبد خرید`}
            onClick={(e) => {
              e.stopPropagation()
              add(product)
            }}
          >
            <Plus />
          </button>
        </div>

        <div className="card__body">
          <span className="card__brand">Lumiel</span>
          <h3 className="card__name" onClick={() => onOpen(product)}>
            {product.name}
          </h3>
          <p className="card__desc">{product.short}</p>
          <div className="card__foot">
            <span className="card__price">{toman(product.price)}</span>
            <span className="card__size">{product.size}</span>
          </div>
        </div>
      </article>
    </div>
  )
}
