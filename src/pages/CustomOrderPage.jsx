import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { CheckIcon } from '../components/Icons.jsx'
import { api } from '../lib/api.js'

const initialForm = {
  name: '',
  phone: '',
  style: '',
  colors: '',
  budget: '',
  date: '',
  notes: '',
}

export default function CustomOrderPage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState('')

  const setField = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setStatus('saving')
    setError('')
    try {
      const data = await api.customOrder(form)
      setRequestId(data.request.id)
      setStatus('done')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="سفارش اختصاصی"
        title="دسته‌گلی که فقط برای شما ساخته می‌شود"
        description="از سلیقه، رنگ‌ها و حال‌وهوای مورد علاقه‌تان بگویید؛ تیم ما طرحی اختصاصی برای شما آماده می‌کند و پیش از آماده‌سازی با شما هماهنگ می‌شود."
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative hidden overflow-hidden border border-[var(--line)] lg:block">
            <img
              src="/images/about-florist.jpg"
              alt="ترکیب گل‌های تیره در نور کم"
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0709] via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="display-nastaliq text-2xl text-ivory/90">گلی که فقط برای شماست</p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ivory/50">
                هر سفارش اختصاصی با گفت‌وگو شروع می‌شود و با یک دسته‌گل بی‌همتا پایان می‌یابد.
              </p>
            </div>
          </div>

          {status === 'done' ? (
            <div className="flex flex-col items-center justify-center border border-[var(--line)] bg-[#100a0d] px-6 py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rose/50 text-pink">
                <CheckIcon className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-5">درخواست ثبت شد</p>
              <h2 className="title-naskh mt-2 text-2xl">به‌زودی با شما تماس می‌گیریم</h2>
              <p className="mt-3 max-w-sm text-[12.5px] leading-[2] text-ivory/50">
                شماره درخواست شما <span dir="ltr" className="text-pink">{requestId}</span> است. همکاران ما
                برای هماهنگی جزئیات و قیمت با شما گفت‌وگو می‌کنند.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/catalog" className="btn btn-ghost">
                  مشاهده کاتالوگ
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setStatus('idle')
                  }}
                  className="btn btn-solid"
                >
                  ثبت درخواست دیگر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="lbl" htmlFor="custom-name">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="custom-name"
                    required
                    value={form.name}
                    onChange={setField('name')}
                    className="field"
                    placeholder="مثلاً نگار رضایی"
                  />
                </div>
                <div>
                  <label className="lbl" htmlFor="custom-phone">
                    شماره تماس
                  </label>
                  <input
                    id="custom-phone"
                    required
                    value={form.phone}
                    onChange={setField('phone')}
                    className="field"
                    placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                    inputMode="tel"
                  />
                </div>
                <div>
                  <label className="lbl" htmlFor="custom-style">
                    سبک دسته‌گل
                  </label>
                  <select
                    id="custom-style"
                    value={form.style}
                    onChange={setField('style')}
                    className="field"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="bridal">دسته‌گل عروس</option>
                    <option value="seasonal">ترکیب فصلی</option>
                    <option value="event">گل‌آرایی مراسم</option>
                    <option value="vase">گلدان و ترکیب</option>
                    <option value="gift">هدیه سازمانی</option>
                  </select>
                </div>
                <div>
                  <label className="lbl" htmlFor="custom-colors">
                    رنگ‌های مورد علاقه
                  </label>
                  <input
                    id="custom-colors"
                    value={form.colors}
                    onChange={setField('colors')}
                    className="field"
                    placeholder="مثلاً صورتی، زرشکی، کرم"
                  />
                </div>
                <div>
                  <label className="lbl" htmlFor="custom-budget">
                    بازه بودجه
                  </label>
                  <select
                    id="custom-budget"
                    value={form.budget}
                    onChange={setField('budget')}
                    className="field"
                  >
                    <option value="">انتخاب کنید</option>
                    <option value="under-300">تا ۳۰۰٬۰۰۰ تومان</option>
                    <option value="300-500">۳۰۰ تا ۵۰۰ هزار تومان</option>
                    <option value="500-1000">۵۰۰ هزار تا ۱ میلیون تومان</option>
                    <option value="over-1000">بیش از ۱ میلیون تومان</option>
                  </select>
                </div>
                <div>
                  <label className="lbl" htmlFor="custom-date">
                    تاریخ تحویل
                  </label>
                  <input
                    id="custom-date"
                    value={form.date}
                    onChange={setField('date')}
                    className="field"
                    placeholder="مثلاً ۲۰ دی"
                  />
                </div>
              </div>

              <div>
                <label className="lbl" htmlFor="custom-notes">
                  توضیحات بیشتر
                </label>
                <textarea
                  id="custom-notes"
                  rows={5}
                  value={form.notes}
                  onChange={setField('notes')}
                  className="field resize-none"
                  placeholder="مناسبت، تعداد، فضای مراسم یا هر جزئیاتی که به ما کمک می‌کند."
                />
              </div>

              {error && <p className="border border-rose/40 px-4 py-3 text-[12.5px] text-rose">{error}</p>}

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status === 'saving'} className="btn btn-solid">
                  {status === 'saving' ? 'در حال ارسال…' : 'ثبت درخواست'}
                </button>
                <p className="text-[11px] text-ivory/35">پاسخ‌گویی در ساعات کاری فروشگاه</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
