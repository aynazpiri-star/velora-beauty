import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { toman } from '../lib/format'
import { Close } from './icons'

export default function ProductModal({ product, onClose }) {
  const { add } = useCart()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (product) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [product, onClose])

  return (
    <div
      className={`modal ${product ? 'open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-hidden={!product}
    >
      {product && (
        <div className="modal__card" onClick={(e) => e.stopPropagation()}>
          <button className="modal__close" onClick={onClose} aria-label="بستن">
            <Close />
          </button>
          <div className="modal__media">
            <img src={product.img} alt={product.name} />
          </div>
          <div className="modal__body">
            <span className="modal__brand">Lumiel</span>
            <h3 className="modal__title">{product.name}</h3>
            <p className="modal__text">{product.long}</p>
            <div className="modal__specs">
              <span>{product.size}</span>
              {product.benefits.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </div>
            <div className="modal__foot">
              <span className="modal__price">{toman(product.price)}</span>
              <button
                className="btn btn--wine"
                onClick={() => {
                  add(product)
                  onClose()
                }}
              >
                افزودن به سبد
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
