import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { useCart } from '../context/CartContext';
import { faDigits, faNum, toman } from '../lib/format';

const EMPTY = {
  first: '',
  last: '',
  phone: '',
  city: '',
  address: '',
  postal: '',
  payment: 'cod',
};

const toLatinDigits = (value) =>
  String(value).replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));

export default function CheckoutPage() {
  const { items, subtotal, clear, count } = useCart();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(null);

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.first.trim().length < 2) next.first = 'نام را کامل وارد کنید.';
    if (form.last.trim().length < 2) next.last = 'نام خانوادگی را کامل وارد کنید.';
    if (!/^09\d{9}$/.test(toLatinDigits(form.phone))) next.phone = 'شماره‌ی موبایل ۱۱ رقمی معتبر نیست.';
    if (form.city.trim().length < 2) next.city = 'شهر را وارد کنید.';
    if (form.address.trim().length < 10) next.address = 'نشانی را کامل‌تر بنویسید.';
    if (!/^\d{10}$/.test(toLatinDigits(form.postal))) next.postal = 'کد پستی باید ۱۰ رقم باشد.';

    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    const code = `VL-${Date.now().toString().slice(-6)}`;
    const order = {
      code,
      items: items.map((i) => ({ id: i.id, name: i.product.name, qty: i.qty, price: i.product.price })),
      total: subtotal,
      customer: { ...form },
      date: new Date().toISOString(),
    };

    try {
      const raw = window.localStorage.getItem('velora-orders-v1');
      const orders = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem('velora-orders-v1', JSON.stringify([order, ...orders].slice(0, 20)));
    } catch {
      /* order history is best-effort */
    }

    setPlaced(order);
    clear();
  };

  if (placed) {
    return (
      <PageLayout>
        <section className="shell flex flex-col items-center py-24 text-center md:py-32">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-choco text-cream">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12.5l4.5 4.5L19 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h1 className="mt-7 text-[28px] font-bold sm:text-[34px]">سفارش شما ثبت شد</h1>
          <p className="mt-4 max-w-md text-[13px] leading-7 text-choco/55">
            سپاس از انتخاب ولورا. کارشناسان ما برای هماهنگی ارسال با شما تماس می‌گیرند.
          </p>
          <p className="mt-7 rounded-full border border-choco/15 px-5 py-2 text-[12px] num">
            کد پیگیری: <span dir="ltr">{placed.code}</span>
          </p>

          <div className="mt-8 w-full max-w-sm rounded-[24px] bg-cream p-6 text-right">
            <div className="flex items-center justify-between text-[12px] text-choco/55">
              <span>تعداد قطعات</span>
              <span className="num">{faNum(placed.items.reduce((s, i) => s + i.qty, 0))}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[13px] font-medium">
              <span>مبلغ</span>
              <span className="num">{toman(placed.total)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-[12px] text-choco/55">
              <span>روش پرداخت</span>
              <span>{placed.customer.payment === 'cod' ? 'پرداخت در محل' : 'کارت به کارت'}</span>
            </div>
          </div>

          <Link to="/shop" className="btn-solid mt-9">
            بازگشت به فروشگاه
          </Link>
        </section>
      </PageLayout>
    );
  }

  if (count === 0) {
    return (
      <PageLayout>
        <section className="shell flex flex-col items-center py-28 text-center">
          <h1 className="text-[26px] font-bold">سبد خرید خالی است</h1>
          <p className="mt-3 text-[13px] text-choco/55">
            برای تکمیل سفارش، ابتدا ساعتی را به سبد اضافه کنید.
          </p>
          <Link to="/shop" className="btn-solid mt-8">
            دیدن مجموعه
          </Link>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="shell pt-12 md:pt-16">
        <p className="eyebrow">تسویه‌ی سفارش</p>
        <h1 className="mt-3 text-[30px] font-bold leading-tight sm:text-[40px]">
          اطلاعات ارسال
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <form onSubmit={submit} noValidate className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام" error={errors.first}>
                <input
                  className="field"
                  value={form.first}
                  onChange={update('first')}
                  placeholder="نام شما"
                />
              </Field>
              <Field label="نام خانوادگی" error={errors.last}>
                <input
                  className="field"
                  value={form.last}
                  onChange={update('last')}
                  placeholder="نام خانوادگی"
                />
              </Field>
              <Field label="شماره‌ی موبایل" error={errors.phone}>
                <input
                  className="field num"
                  value={form.phone}
                  onChange={update('phone')}
                  inputMode="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  dir="ltr"
                />
              </Field>
              <Field label="شهر" error={errors.city}>
                <input
                  className="field"
                  value={form.city}
                  onChange={update('city')}
                  placeholder="تهران"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="نشانی کامل" error={errors.address}>
                  <textarea
                    className="field min-h-[96px] resize-none"
                    value={form.address}
                    onChange={update('address')}
                    placeholder="خیابان، کوچه، پلاک و واحد"
                  />
                </Field>
              </div>
              <Field label="کد پستی" error={errors.postal}>
                <input
                  className="field num"
                  value={form.postal}
                  onChange={update('postal')}
                  inputMode="numeric"
                  placeholder="۱۰ رقم"
                  dir="ltr"
                />
              </Field>
            </div>

            <fieldset className="mt-9">
              <legend className="text-[11px] tracking-[0.24em] text-choco/45">روش پرداخت</legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { value: 'cod', title: 'پرداخت در محل', note: 'هنگام تحویل سفارش' },
                  { value: 'transfer', title: 'کارت به کارت', note: 'هماهنگی پس از ثبت سفارش' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-[20px] border p-5 transition-colors ${
                      form.payment === option.value
                        ? 'border-choco bg-cream'
                        : 'border-choco/15 hover:border-choco/35'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value={option.value}
                        checked={form.payment === option.value}
                        onChange={update('payment')}
                        className="accent-choco"
                      />
                      <span className="text-[13px] font-medium">{option.title}</span>
                    </span>
                    <span className="mt-2 block pr-6 text-[11px] text-choco/45">
                      {option.note}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="btn-solid mt-9 w-full sm:w-auto">
              ثبت سفارش
            </button>
            <p className="mt-4 text-[11px] leading-6 text-choco/45">
              با ثبت سفارش، شرایط خرید و بازگشت کالای ولورا را می‌پذیرید.
            </p>
          </form>

          <aside className="lg:col-span-5">
            <div className="rounded-[26px] bg-cream p-7">
              <h2 className="text-[15px] font-bold">سفارش شما</h2>
              <ul className="mt-5 space-y-4">
                {items.map(({ id, qty, product }) => (
                  <li key={id} className="flex items-center justify-between gap-4 text-[12px]">
                    <span className="text-choco/70">
                      {product.name}
                      <span className="mr-2 text-choco/40 num">× {faNum(qty)}</span>
                    </span>
                    <span className="num whitespace-nowrap">{faNum(product.price * qty)}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 space-y-3 border-t border-choco/10 pt-5 text-[12px]">
                <div className="flex items-center justify-between">
                  <dt className="text-choco/55">جمع کالاها</dt>
                  <dd className="num">{toman(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-choco/55">ارسال</dt>
                  <dd className="text-choco/70">رایگان</dd>
                </div>
                <div className="flex items-center justify-between pt-2 text-[14px] font-medium">
                  <dt>مبلغ قابل پرداخت</dt>
                  <dd className="num">{toman(subtotal)}</dd>
                </div>
              </dl>

              <Link
                to="/cart"
                className="mt-6 block text-center text-[11px] text-choco/45 transition-colors hover:text-choco"
              >
                ویرایش سبد خرید
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] text-choco/45">{label}</span>
      {children}
      <span className="mt-1 block h-4 text-[11px] text-[#8a3b25]">{error ?? ''}</span>
    </label>
  );
}
