import { FREE_SHIPPING_FROM } from '../lib/cart.js'
import { faNum, toman } from '../lib/format.js'

export default function OrderSummary({ subtotal, shipping, total, children, items, title = 'خلاصه سفارش' }) {
  return (
    <aside className="card h-fit p-6 md:p-7">
      <h2 className="title-naskh text-lg text-ivory/90">{title}</h2>

      {items && items.length > 0 && (
        <ul className="mt-5 space-y-3 border-b border-[var(--line-soft)] pb-5">
          {items.map((item) => (
            <li key={item.key} className="flex items-center gap-3">
              <div className="h-12 w-10 shrink-0 overflow-hidden border border-[var(--line)]">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] text-ivory/80">{item.name}</p>
                <p className="text-[10.5px] text-ivory/35">
                  {item.sizeLabel} × {faNum(item.qty)}
                </p>
              </div>
              <span className="shrink-0 text-[11.5px] text-ivory/55">{toman(item.unitPrice * item.qty)}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 space-y-3 text-[12.5px] text-ivory/60">
        <div className="flex items-center justify-between">
          <span>جمع دسته‌گل‌ها</span>
          <span className="text-ivory/80">{toman(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>هزینه ارسال</span>
          <span className={shipping === 0 ? 'text-pink' : 'text-ivory/80'}>
            {shipping === 0 ? 'رایگان' : toman(shipping)}
          </span>
        </div>
        <div className="hairline my-4" />
        <div className="flex items-center justify-between text-[14px] text-ivory">
          <span>مبلغ قابل پرداخت</span>
          <span className="text-pink">{toman(total)}</span>
        </div>
      </div>
      {children}
      <p className="mt-4 text-[10.5px] leading-relaxed text-ivory/30">
        ارسال رایگان برای سفارش‌های بالای {toman(FREE_SHIPPING_FROM)}.
      </p>
    </aside>
  )
}
