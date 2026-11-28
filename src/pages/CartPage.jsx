import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import WatchVisual from '../components/WatchVisual';
import { useCart } from '../context/CartContext';
import { faNum, toman } from '../lib/format';

export default function CartPage() {
  const { items, setQty, remove, subtotal, count } = useCart();

  return (
    <PageLayout>
      <section className="shell pt-12 md:pt-16">
        <p className="eyebrow">سبد خرید</p>
        <h1 className="mt-3 text-[30px] font-bold leading-tight sm:text-[40px]">
          {count > 0 ? `${faNum(count)} قطعه انتخاب‌شده` : 'سبد شما خالی است'}
        </h1>

        {items.length === 0 ? (
          <div className="mt-14 flex flex-col items-center rounded-[28px] border border-choco/10 px-6 py-20 text-center">
            <div className="h-40 w-24 opacity-60">
              <WatchVisual variant="gold" className="h-full w-full" />
            </div>
            <p className="mt-6 text-[13px] text-choco/55">
              هنوز ساعتی انتخاب نکرده‌اید. مجموعه‌ی ما منتظر شماست.
            </p>
            <Link to="/shop" className="btn-solid mt-7">
              دیدن مجموعه
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ul className="divide-y divide-choco/10 border-y border-choco/10">
                {items.map(({ id, qty, product }) => (
                  <li key={id} className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center">
                    <Link
                      to={`/product/${id}`}
                      className="relative h-[132px] w-[112px] shrink-0 overflow-hidden rounded-[20px] bg-gradient-to-b from-cream to-sand-200"
                    >
                      <WatchVisual
                        variant={product.variant}
                        title={product.name}
                        className="absolute left-1/2 top-1/2 h-[150px] w-auto -translate-x-1/2 -translate-y-1/2"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link to={`/product/${id}`} className="text-[15px] font-medium hover:opacity-70">
                        {product.name}
                      </Link>
                      <p className="mt-1 text-[10px] tracking-[0.22em] text-choco/40" dir="ltr">
                        {product.en}
                      </p>
                      <p className="num mt-3 text-[12px] text-choco/55">
                        {toman(product.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="flex items-center rounded-full border border-choco/15">
                        <button
                          type="button"
                          onClick={() => setQty(id, qty - 1)}
                          aria-label="کاهش تعداد"
                          className="flex h-9 w-9 items-center justify-center text-choco/60 transition-colors hover:text-choco"
                        >
                          −
                        </button>
                        <span className="num w-6 text-center text-[12px]">{faNum(qty)}</span>
                        <button
                          type="button"
                          onClick={() => setQty(id, qty + 1)}
                          aria-label="افزایش تعداد"
                          className="flex h-9 w-9 items-center justify-center text-choco/60 transition-colors hover:text-choco"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-left">
                        <p className="num text-[13px] font-medium">
                          {toman(product.price * qty)}
                        </p>
                        <button
                          type="button"
                          onClick={() => remove(id)}
                          className="mt-1 text-[11px] text-choco/40 transition-colors hover:text-choco"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-[26px] bg-cream p-7">
                <h2 className="text-[15px] font-bold">خلاصه‌ی سفارش</h2>
                <dl className="mt-6 space-y-4 text-[12px]">
                  <div className="flex items-center justify-between">
                    <dt className="text-choco/55">جمع کالاها</dt>
                    <dd className="num">{toman(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-choco/55">ارسال بیمه‌شده</dt>
                    <dd className="text-choco/70">رایگان</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-choco/10 pt-4 text-[14px] font-medium">
                    <dt>مبلغ قابل پرداخت</dt>
                    <dd className="num">{toman(subtotal)}</dd>
                  </div>
                </dl>

                <Link to="/checkout" className="btn-solid mt-7 w-full">
                  ادامه‌ی خرید
                </Link>
                <Link
                  to="/shop"
                  className="mt-4 block text-center text-[11px] text-choco/45 transition-colors hover:text-choco"
                >
                  افزودن ساعت دیگر
                </Link>
              </div>

              <p className="mt-5 px-2 text-[11px] leading-6 text-choco/45">
                ارسال همه‌ی سفارش‌ها با بسته‌بندی ایمن و بیمه‌ی کامل انجام می‌شود. امکان
                بازگشت کالا تا ۷ روز وجود دارد.
              </p>
            </aside>
          </div>
        )}
      </section>
    </PageLayout>
  );
}
