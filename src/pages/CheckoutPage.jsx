import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary.jsx'
import { useCart } from '../context/CartContext.jsx'
import { api } from '../lib/api.js'
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '../lib/cart.js'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  city: 'تهران',
  address: '',
  date: '',
  window: 'afternoon',
  note: '',
  paymentMethod: 'cash',
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  const setField = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setStatus('saving')
    setError('')
    try {
      const { order } = await api.createOrder({
        items: items.map(({ productId, sizeId, qty }) => ({ productId, sizeId, qty })),
        customer: { name: form.name, phone: form.phone, email: form.email },
        delivery: {
          city: form.city,
          address: form.address,
          date: form.date,
          window: form.window,
        },
        note: form.note,
        paymentMethod: form.paymentMethod,
      })
      setStatus('done')
      clear()
      navigate(`/order/${order.id}`, { replace: true })
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (items.length === 0 && status !== 'done') {
    return (
      <div className="shell page-top flex min-h-[50vh] flex-col items-center justify-center pb-24 text-center">
        <p className="title-naskh text-2xl">سبد خرید شما خالی است</p>
        <p className="mt-3 text-[12.5px] text-ivory/45">برای ثبت سفارش، ابتدا دسته‌گلی انتخاب کنید.</p>
        <Link to="/catalog" className="btn btn-solid mt-7">
          مشاهده کاتالوگ
        </Link>
      </div>
    )
  }

  return (
    <div className="shell page-top pb-20">
      <div className="border-b border-[var(--line-soft)] pb-6">
        <p className="eyebrow">تکمیل سفارش</p>
        <h1 className="title-naskh mt-2 text-[1.9rem] md:text-[2.4rem]">اطلاعات تحویل</h1>
      </div>

      <form onSubmit={submit} className="mt-8 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
        <div className="space-y-9">
          <section>
            <h2 className="title-naskh text-[15px] text-ivory/80">اطلاعات خریدار</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="lbl" htmlFor="checkout-name">
                  نام و نام خانوادگی
                </label>
                <input
                  id="checkout-name"
                  required
                  value={form.name}
                  onChange={setField('name')}
                  className="field"
                  placeholder="مثلاً سارا احمدی"
                />
              </div>
              <div>
                <label className="lbl" htmlFor="checkout-phone">
                  شماره تماس
                </label>
                <input
                  id="checkout-phone"
                  required
                  value={form.phone}
                  onChange={setField('phone')}
                  className="field"
                  placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                  inputMode="tel"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="lbl" htmlFor="checkout-email">
                  ایمیل (اختیاری)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  className="field"
                  placeholder="name@example.com"
                  dir="ltr"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="title-naskh text-[15px] text-ivory/80">نشانی و زمان تحویل</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="lbl" htmlFor="checkout-city">
                  شهر
                </label>
                <input
                  id="checkout-city"
                  required
                  value={form.city}
                  onChange={setField('city')}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl" htmlFor="checkout-date">
                  تاریخ تحویل
                </label>
                <input
                  id="checkout-date"
                  value={form.date}
                  onChange={setField('date')}
                  className="field"
                  placeholder="مثلاً ۱۵ دی"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="lbl" htmlFor="checkout-address">
                  نشانی کامل
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={form.address}
                  onChange={setField('address')}
                  className="field resize-none"
                  placeholder="خیابان، کوچه، پلاک، واحد و نشانه‌های نشانی"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="lbl" htmlFor="checkout-window">
                  بازه زمانی تحویل
                </label>
                <select
                  id="checkout-window"
                  value={form.window}
                  onChange={setField('window')}
                  className="field"
                >
                  <option value="morning">صبح، ۹ تا ۱۲</option>
                  <option value="afternoon">بعدازظهر، ۱۲ تا ۱۶</option>
                  <option value="evening">عصر، ۱۶ تا ۲۰</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="lbl" htmlFor="checkout-note">
                  یادداشت سفارش (اختیاری)
                </label>
                <textarea
                  id="checkout-note"
                  rows={3}
                  value={form.note}
                  onChange={setField('note')}
                  className="field resize-none"
                  placeholder="متن کارت پیام یا توضیحی که باید بدانیم"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="title-naskh text-[15px] text-ivory/80">روش پرداخت</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                {
                  value: 'cash',
                  title: 'پرداخت هنگام تحویل',
                  text: 'مبلغ سفارش را هنگام تحویل به پیک پرداخت می‌کنید.',
                },
                {
                  value: 'card',
                  title: 'کارت به کارت',
                  text: 'شماره کارت پس از تأیید سفارش برای شما ارسال می‌شود.',
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer border p-4 transition-colors ${
                    form.paymentMethod === option.value
                      ? 'border-rose/70 bg-rose/[0.07]'
                      : 'border-[var(--line)] hover:border-rose/40'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.value}
                      checked={form.paymentMethod === option.value}
                      onChange={setField('paymentMethod')}
                      className="accent-[#A66A7B]"
                    />
                    <span className="text-[13px] text-ivory/85">{option.title}</span>
                  </span>
                  <span className="mt-2 block pe-6 text-[11px] leading-relaxed text-ivory/40">
                    {option.text}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-[10.5px] leading-relaxed text-ivory/30">
              پرداخت آنلاین پس از اتصال درگاه بانکی فعال خواهد شد.
            </p>
          </section>

          {error && <p className="border border-rose/40 px-4 py-3 text-[12.5px] text-rose">{error}</p>}
        </div>

        <OrderSummary subtotal={subtotal} shipping={shipping} total={total} items={items}>
          <button type="submit" disabled={status === 'saving'} className="btn btn-solid mt-6 w-full">
            {status === 'saving' ? 'در حال ثبت سفارش…' : 'ثبت نهایی سفارش'}
          </button>
          <Link
            to="/cart"
            className="mt-3 block text-center text-[11.5px] text-ivory/40 transition-colors hover:text-pink"
          >
            بازگشت به سبد خرید
          </Link>
        </OrderSummary>
      </form>
    </div>
  )
}
