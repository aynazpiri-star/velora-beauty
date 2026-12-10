import { formatPrice } from '../lib/format'
import { PlusIcon } from './Icons'

export default function ProductCard({ product, onOpen, onAdd }) {
  return (
    <article className="product-card">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button
        type="button"
        className="product-media"
        style={{ background: product.imageBg }}
        onClick={() => onOpen(product)}
        aria-label={`مشاهده ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
      </button>
      <div className="product-body">
        <h3>
          <button type="button" className="product-name" onClick={() => onOpen(product)}>
            {product.name}
          </button>
        </h3>
        <p>{product.short}</p>
        <div className="product-foot">
          <button
            type="button"
            className="add-btn"
            onClick={() => onAdd(product)}
            aria-label={`افزودن ${product.name} به سبد خرید`}
          >
            <PlusIcon />
          </button>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  )
}
