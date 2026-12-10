import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { FEATURED_IDS, byId } from '../data/products'
import { faDigits, toman } from '../lib/format'
import { Plus } from './icons'

export default function Recommended({ onOpen }) {
  const { add } = useCart()
  const list = FEATURED_IDS.map(byId)
  const [idx, setIdx] = useState(0)
  const product = list[idx]

  return (
    <section className="rec" id="recommended">
      <div className="rec__media">
        <img
          src="/images/rec-model.webp"
          alt="مدل لومیِل در حال نگه‌داشتن مجموعه‌ی محصولات"
          loading="lazy"
        />
      </div>

      <div className="rec__panel">
        <div className="rec__top">
          <h2 className="rec__title">پیشنهاد ما</h2>
        </div>

        <div className="rec__stage">
          <div className="rec__pager" role="tablist" aria-label="انتخاب محصول پیشنهادی">
            {list.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={i === idx}
                aria-label={item.big}
                className={i === idx ? 'active' : ''}
                onClick={() => setIdx(i)}
              >
                {faDigits(i + 1)}
              </button>
            ))}
          </div>
          <img
            key={product.id}
            className="rec__bottle"
            src={product.featuredImg || product.img}
            alt={product.name}
            loading="lazy"
          />
        </div>

        <h3 className="rec__name">{product.big}</h3>
        <p className="rec__desc">{product.featuredDesc || product.long}</p>
        <div className="rec__benefits">
          {product.benefits.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
        <div className="rec__buy">
          <span className="rec__price">{toman(product.price)}</span>
          <button className="btn btn--wine" onClick={() => add(product)}>
            افزودن به سبد
          </button>
          <button className="btn btn--ghost btn--sm" onClick={() => onOpen(product)}>
            جزئیات
          </button>
        </div>

        <button className="rec__plus" aria-label="افزودن به سبد خرید" onClick={() => add(product)}>
          <Plus />
        </button>
      </div>
    </section>
  )
}
