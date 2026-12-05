import { Link } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary.jsx'
import { MinusIcon, PlusIcon, TrashIcon } from '../components/Icons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '../lib/cart.js'
import { faNum, toman } from '../lib/format.js'

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, count } = useCart()

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  return (
    <div className="shell page-top pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line-soft)] pb-6">
        <div>
          <p className="eyebrow">سبد خرید</p>
          <h1 className="title-naskh mt-2 text-[1.9rem] md:text-[2.4rem]">دسته‌گل‌های انتخابی شما</h1>
        </div>
        <span className="text-[11.5px] text-ivory/40">{faNum(count)} دسته‌گل</span>
      </div>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center py-12 text-center">
          <p className="title-naskh text-xl text-ivory/85">سبد خرید شما خالی است</p>
          <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-ivory/45">
            از مجموعه‌های فصل یکی را انتخاب کنید یا سفارش اختصاصی خود را ثبت کنید.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/catalog" className="btn btn-solid">
              مشاهده کاتالوگ
            </Link>
            <Link to="/custom-order" className="btn btn-ghost">
              سفارش اختصاصی
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <ul className="divide-y divide-[var(--line-soft)] border-y border-[var(--line)]">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4 py-5 md:gap-6">
                <Link
                  to={`/product/${item.slug}`}
                  className="h-24 w-20 shrink-0 overflow-hidden border border-[var(--line)] md:h-28 md:w-24"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        to={`/product/${item.slug}`}
                        className="title-naskh text-[17px] text-ivory/90 transition-colors hover:text-pink"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[11px] text-ivory/40">اندازه {item.sizeLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`حذف ${item.name}`}
                      className="p-1 text-ivory/30 transition-colors hover:text-rose"
                    >
                      <TrashIcon />
                    </button>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center border border-[var(--line)]">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty + 1)}
                        aria-label="افزایش تعداد"
                        className="px-2.5 py-2 text-ivory/60 transition-colors hover:text-pink"
                      >
                        <PlusIcon className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-[12px]">{faNum(item.qty)}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.qty - 1)}
                        aria-label="کاهش تعداد"
                        className="px-2.5 py-2 text-ivory/60 transition-colors hover:text-pink"
                      >
                        <MinusIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-[13px] text-pink">{toman(item.unitPrice * item.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <OrderSummary subtotal={subtotal} shipping={shipping} total={total}>
            <Link to="/checkout" className="btn btn-solid mt-6 w-full">
              ادامه و ثبت سفارش
            </Link>
            <Link to="/catalog" className="mt-3 block text-center text-[11.5px] text-ivory/40 transition-colors hover:text-pink">
              افزودن دسته‌گل دیگر
            </Link>
          </OrderSummary>
        </div>
      )}
    </div>
  )
}
