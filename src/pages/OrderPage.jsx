import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckIcon } from '../components/Icons.jsx'
import { api } from '../lib/api.js'
import { faDate, faNum, toman } from '../lib/format.js'

const windowLabels = {
  morning: 'صبح، ۹ تا ۱۲',
  afternoon: 'بعدازظهر، ۱۲ تا ۱۶',
  evening: 'عصر، ۱۶ تا ۲۰',
}

export default function OrderPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')
    api
      .order(id)
      .then((data) => {
        if (!active) return
        setOrder(data.order)
        setStatus('ready')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [id])

  if (status === 'loading') {
    return (
      <div className="shell page-top pb-24">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="h-6 w-40 animate-pulse bg-[#1a1015]" />
          <div className="h-32 w-full animate-pulse bg-[#150d11]" />
          <div className="h-24 w-full animate-pulse bg-[#150d11]" />
        </div>
      </div>
    )
  }

  if (status === 'error' || !order) {
    return (
      <div className="shell page-top flex min-h-[50vh] flex-col items-center justify-center pb-24 text-center">
        <p className="title-naskh text-2xl">سفارشی با این شماره پیدا نشد</p>
        <p className="mt-3 text-[12.5px] text-ivory/45">شماره سفارش را بررسی کنید یا با ما تماس بگیرید.</p>
        <Link to="/catalog" className="btn btn-ghost mt-7">
          بازگشت به کاتالوگ
        </Link>
      </div>
    )
  }

  return (
    <div className="shell page-top pb-20">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col items-center border border-[var(--line)] bg-[#100a0d] px-6 py-12 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rose/50 text-pink">
            <CheckIcon className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-5">سفارش ثبت شد</p>
          <h1 className="title-naskh mt-2 text-[1.8rem] md:text-[2.2rem]">از انتخاب شما سپاسگزاریم</h1>
          <p className="mt-3 max-w-md text-[12.5px] leading-[2] text-ivory/50">
            همکاران ما برای هماهنگی نهایی و زمان تحویل با شما تماس می‌گیرند.
          </p>

          <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-4 border-t border-[var(--line-soft)] pt-6 text-[12px] sm:grid-cols-3">
            <div>
              <p className="text-[10.5px] text-ivory/35">شماره سفارش</p>
              <p className="mt-1 text-ivory/85" dir="ltr">
                {order.id}
              </p>
            </div>
            <div>
              <p className="text-[10.5px] text-ivory/35">تاریخ ثبت</p>
              <p className="mt-1 text-ivory/85">{faDate(order.createdAt)}</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[10.5px] text-ivory/35">وضعیت</p>
              <p className="mt-1 text-pink">{order.status}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 border border-[var(--line)]">
          <h2 className="title-naskh border-b border-[var(--line-soft)] px-5 py-4 text-[15px] text-ivory/85">
            دسته‌گل‌های سفارش
          </h2>
          <ul className="divide-y divide-[var(--line-soft)]">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.sizeId}`} className="flex items-center gap-4 px-5 py-4">
                <div className="h-16 w-12 shrink-0 overflow-hidden border border-[var(--line)]">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="title-naskh text-[15px] text-ivory/90">{item.name}</p>
                  <p className="mt-1 text-[11px] text-ivory/40">
                    اندازه {item.sizeLabel} × {faNum(item.qty)}
                  </p>
                </div>
                <span className="text-[12.5px] text-pink">{toman(item.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2.5 border-t border-[var(--line-soft)] px-5 py-4 text-[12px] text-ivory/55">
            <div className="flex justify-between">
              <span>جمع دسته‌گل‌ها</span>
              <span>{toman(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>هزینه ارسال</span>
              <span>{order.shipping === 0 ? 'رایگان' : toman(order.shipping)}</span>
            </div>
            <div className="flex justify-between pt-2 text-[13.5px] text-ivory">
              <span>مبلغ کل</span>
              <span className="text-pink">{toman(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="border border-[var(--line)] p-5">
            <p className="text-[10.5px] text-ivory/35">اطلاعات تحویل</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ivory/70">
              {order.customer.name}
              <br />
              {order.delivery.city}، {order.delivery.address}
              <br />
              {order.delivery.date ? `تاریخ تحویل: ${order.delivery.date}` : 'تاریخ تحویل: هماهنگی تلفنی'}
              <br />
              {windowLabels[order.delivery.window] || 'بازه زمانی هماهنگ می‌شود'}
            </p>
          </div>
          <div className="border border-[var(--line)] p-5">
            <p className="text-[10.5px] text-ivory/35">پرداخت</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ivory/70">
              {order.paymentMethod === 'card' ? 'کارت به کارت' : 'پرداخت هنگام تحویل'}
              <br />
              {order.customer.phone}
              {order.customer.email ? (
                <>
                  <br />
                  <span dir="ltr">{order.customer.email}</span>
                </>
              ) : null}
            </p>
          </div>
        </div>

        {order.note && (
          <div className="mt-4 border border-[var(--line)] p-5">
            <p className="text-[10.5px] text-ivory/35">یادداشت شما</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-ivory/70">{order.note}</p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/catalog" className="btn btn-ghost">
            ادامه خرید
          </Link>
          <Link to="/" className="btn btn-solid">
            بازگشت به خانه
          </Link>
        </div>
      </div>
    </div>
  )
}
