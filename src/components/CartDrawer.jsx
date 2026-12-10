import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice, toFa } from '../lib/format'
import { CheckIcon, CloseIcon, MinusIcon, PlusIcon } from './Icons'
import './cart.css'

const FREE_SHIPPING = 500000

export default function CartDrawer({ open, onClose, onBrowse }) {
  const { items, count, total, updateQuantity, removeItem, clearCart } = useCart()
  const [step, setStep] = useState('cart')
  const [orderCode, setOrderCode] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      setStep('cart')
      setError('')
    }
  }, [open])

  if (!open) return null

  const remaining = Math.max(FREE_SHIPPING - total, 0)

  const submitOrder = (event) => {
    event.preventDefault()
    if (form.name.trim().length < 3 || form.phone.trim().length < 8 || form.address.trim().length < 8) {
      setError('لطفاً نام، شماره تماس و نشانی را کامل وارد کنید.')
      return
    }
    const code = `LML-${Date.now().toString().slice(-6)}`
    try {
      const saved = JSON.parse(window.localStorage.getItem('lumiel-orders') || '[]')
      const orders = Array.isArray(saved) ? saved : []
      window.localStorage.setItem(
        'lumiel-orders',
        JSON.stringify([
          ...orders,
          {
            code,
            createdAt: new Date().toISOString(),
            customer: form,
            items: items.map((item) => ({ id: item.id, qty: item.qty, price: item.product.price })),
            total,
          },
        ]),
      )
    } catch {
      /* the confirmation below still reflects this session's order */
    }
    setOrderCode(code)
    setError('')
    setStep('done')
    clearCart()
    setForm({ name: '', phone: '', address: '' })
  }

  return (
    <div className="cart-layer" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <button type="button" className="cart-layer__backdrop" onClick={onClose} aria-label="بستن سبد خرید" />

      <aside className="cart-panel">
        <header className="cart-head">
          <h2>
            سبد خرید {count > 0 && <span className="cart-head__count">({toFa(count)})</span>}
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن سبد خرید">
            <CloseIcon />
          </button>
        </header>

        {step === 'done' ? (
          <div className="cart-done">
            <span className="cart-done__icon">
              <CheckIcon size={26} />
            </span>
            <h3>سفارش شما ثبت شد</h3>
            <p>
              کد پیگیری: <strong dir="ltr">{orderCode}</strong>
            </p>
            <p className="muted">همکاران ما برای هماهنگی ارسال با شما تماس می‌گیرند.</p>
            <button type="button" className="btn" onClick={onClose}>
              بازگشت به فروشگاه
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">♡</span>
            <h3>سبد خرید شما خالی است</h3>
            <p className="muted">محصولات لومیِل را ببینید و اولین انتخاب‌تان را اضافه کنید.</p>
            <button type="button" className="btn" onClick={onBrowse}>
              مشاهده محصولات
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            <ul className="cart-items">
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <span className="cart-item__img" style={{ background: item.product.imageBg }}>
                    <img src={item.product.image} alt={item.product.name} />
                  </span>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.product.name}</p>
                    <p className="cart-item__price">{formatPrice(item.product.price)}</p>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.qty - 1)}
                        aria-label={`کاهش تعداد ${item.product.name}`}
                      >
                        <MinusIcon size={13} />
                      </button>
                      <span>{toFa(item.qty)}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        aria-label={`افزایش تعداد ${item.product.name}`}
                      >
                        <PlusIcon size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item__side">
                    <span className="cart-item__total">{formatPrice(item.product.price * item.qty)}</span>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id)}
                      aria-label={`حذف ${item.product.name} از سبد خرید`}
                    >
                      <CloseIcon size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart-foot">
              <p className="cart-ship">
                {remaining > 0
                  ? `برای ارسال رایگان ${formatPrice(remaining)} دیگر خرید کنید.`
                  : 'ارسال این سفارش رایگان است ♡'}
              </p>
              <div className="cart-total">
                <span>جمع کل</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button type="button" className="btn cart-submit" onClick={() => setStep('form')}>
                تکمیل سفارش
              </button>
              <button type="button" className="cart-continue" onClick={onClose}>
                ادامه خرید
              </button>
            </footer>
          </>
        ) : (
          <form className="cart-form" onSubmit={submitOrder} noValidate>
            <p className="cart-form__hint">برای ثبت سفارش، اطلاعات زیر را تکمیل کنید.</p>
            <label>
              نام و نام خانوادگی
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="مثلاً سارا محمدی"
              />
            </label>
            <label>
              شماره تماس
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              />
            </label>
            <label>
              نشانی
              <textarea
                rows={3}
                value={form.address}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
                placeholder="شهر، خیابان، پلاک"
              />
            </label>
            {error && <p className="cart-form__error">{error}</p>}
            <div className="cart-total">
              <span>مبلغ قابل پرداخت</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button type="submit" className="btn cart-submit">
              ثبت سفارش
            </button>
            <button type="button" className="cart-continue" onClick={() => setStep('cart')}>
              بازگشت به سبد
            </button>
          </form>
        )}
      </aside>
    </div>
  )
}
