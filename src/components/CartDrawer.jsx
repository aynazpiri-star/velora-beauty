import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { faDigits, toman } from '../lib/format'
import { Close, Minus, Plus } from './icons'

export default function CartDrawer({ open, onClose }) {
  const { items, count, total, setQty, remove, notify } = useCart()

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div className={`overlay ${open ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside
        className={`drawer ${open ? 'open' : ''}`}
        aria-hidden={!open}
        aria-label="سبد خرید"
      >
        <div className="drawer__head">
          <h2 className="drawer__title">سبد خرید ({faDigits(count)})</h2>
          <button className="drawer__close" onClick={onClose} aria-label="بستن سبد خرید">
            <Close />
          </button>
        </div>

        <div className="drawer__body">
          {items.length === 0 && (
            <p className="drawer__empty">
              <span>سبد تو خالی است.</span>
              محصولی انتخاب کن تا روتین درخشانت شروع شود.
            </p>
          )}

          {items.map((item) => (
            <div className="citem" key={item.id}>
              <span className="citem__thumb">
                <img src={item.img} alt="" />
              </span>
              <div>
                <p className="citem__name">{item.name}</p>
                <p className="citem__meta">{item.size}</p>
                <div className="qty">
                  <button
                    onClick={() => setQty(item.id, item.qty + 1)}
                    aria-label={`افزایش تعداد ${item.name}`}
                  >
                    <Plus />
                  </button>
                  <span>{faDigits(item.qty)}</span>
                  <button
                    onClick={() => setQty(item.id, item.qty - 1)}
                    aria-label={`کاهش تعداد ${item.name}`}
                  >
                    <Minus />
                  </button>
                </div>
              </div>
              <div className="citem__right">
                <span className="citem__price">{toman(item.price * item.qty)}</span>
                <button className="citem__del" onClick={() => remove(item.id)}>
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="drawer__foot">
          <div className="drawer__sum">
            <span>تعداد اقلام</span>
            <span>{faDigits(count)} عدد</span>
          </div>
          <div className="drawer__total">
            <span>مجموع</span>
            <span>{toman(total)}</span>
          </div>
          <button
            className="btn btn--wine drawer__cta"
            onClick={() => notify('پرداخت به‌زودی فعال می‌شود')}
            disabled={items.length === 0}
            style={items.length === 0 ? { opacity: 0.5 } : undefined}
          >
            رفتن به پرداخت
          </button>
          <p className="drawer__note">ارسال رایگان برای سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان</p>
        </div>
      </aside>
    </>
  )
}
