import { useEffect, useState } from 'react'
import { formatPrice, toFa } from '../lib/format'
import { CloseIcon, MinusIcon, PlusIcon } from './Icons'
import './modal.css'

export default function ProductModal({ product, onClose, onAdd }) {
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
  }, [product])

  useEffect(() => {
    if (!product) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  if (!product) return null

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label={product.name}>
      <button type="button" className="modal-layer__backdrop" onClick={onClose} aria-label="بستن" />

      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose} aria-label="بستن">
          <CloseIcon />
        </button>

        <div className="modal-media" style={{ background: product.imageBg }}>
          <img src={product.image} alt={product.name} />
          {product.badge && <span className="modal-badge">{product.badge}</span>}
        </div>

        <div className="modal-body">
          <p className="modal-eyebrow">{product.short}</p>
          <h2>{product.name}</h2>
          <p className="modal-text">{product.description}</p>

          <div className="modal-price">{formatPrice(product.price)}</div>

          <div className="modal-actions">
            <div className="qty qty--lg">
              <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="کاهش تعداد">
                <MinusIcon size={14} />
              </button>
              <span>{toFa(qty)}</span>
              <button type="button" onClick={() => setQty((value) => value + 1)} aria-label="افزایش تعداد">
                <PlusIcon size={14} />
              </button>
            </div>

            <button type="button" className="btn modal-add" onClick={() => onAdd(product, qty)}>
              افزودن به سبد خرید
            </button>
          </div>

          <p className="modal-note">ارسال رایگان برای سفارش‌های بالای ۵۰۰ هزار تومان</p>
        </div>
      </div>
    </div>
  )
}
