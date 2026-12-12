import { useEffect, useRef, useState } from 'react'
import { treatments, timeSlots } from '../data/content'
import { formatPersianDate, toEnglishDigits } from '../lib/utils'
import { Calendar, Check, Clock, Close, Phone, Pin, Team } from './Icons'

const emptyForm = { name: '', phone: '', treatment: '', date: '', time: '' }

const todayISO = () => {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const fieldClass =
  'mt-2 w-full rounded-[14px] border border-ink/10 bg-white px-4 py-3 text-[12.5px] text-ink outline-none transition placeholder:text-ink/25 focus:border-ink/25 focus:ring-2 focus:ring-gold/25'

const errorClass = 'mt-1.5 block text-[10.5px] text-[#B4462F]'

export default function BookingModal({ open, onClose, initialTreatment }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState('')
  const nameRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setForm({ ...emptyForm, treatment: initialTreatment || '' })
    setErrors({})
    setStatus('idle')
    setReference('')
    const timer = setTimeout(() => nameRef.current?.focus(), 120)
    return () => clearTimeout(timer)
  }, [open, initialTreatment])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 3) {
      next.name = 'نام و نام خانوادگی را کامل وارد کنید.'
    }
    const phone = toEnglishDigits(form.phone).replace(/[\s-]/g, '')
    if (!/^09\d{9}$/.test(phone)) {
      next.phone = 'شماره موبایل معتبر نیست. مثال: ۰۹۱۲۳۴۵۶۷۸۹'
    }
    if (!form.treatment) next.treatment = 'درمان مورد نظر را انتخاب کنید.'
    if (!form.date) next.date = 'تاریخ مراجعه را انتخاب کنید.'
    else if (form.date < todayISO()) next.date = 'تاریخ انتخاب‌شده گذشته است.'
    if (!form.time) next.time = 'ساعت مراجعه را انتخاب کنید.'
    return next
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: toEnglishDigits(form.phone).replace(/[\s-]/g, ''),
          treatment: form.treatment,
          date: form.date,
          time: toEnglishDigits(form.time),
        }),
      })
      if (!response.ok) throw new Error('request failed')
      const data = await response.json()
      setReference(data.reference)
      setStatus('done')
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-[#04101a]/70 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="رزرو وقت ملاقات"
        className="relative z-10 max-h-[93vh] w-full max-w-[540px] overflow-y-auto rounded-t-[28px] border border-white/60 bg-cream-50 p-5 shadow-panel sm:rounded-[28px] sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink/50 transition hover:bg-ink hover:text-white"
        >
          <Close className="h-4 w-4" />
        </button>

        {status === 'done' ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-[16px] font-bold text-ink">
              درخواست شما ثبت شد
            </h3>
            <p className="mt-2 text-[11.5px] leading-6 text-ink/50">
              شماره پیگیری:{' '}
              <span className="font-semibold text-ink" dir="ltr">
                {reference}
              </span>
            </p>
            <div className="mx-auto mt-4 grid max-w-[320px] gap-2 text-[11px] text-ink/50">
              <p className="flex items-center justify-center gap-2">
                <Team className="h-4 w-4 text-ink/35" />
                {form.name}
              </p>
              <p className="flex items-center justify-center gap-2">
                <Calendar className="h-4 w-4 text-ink/35" />
                {formatPersianDate(form.date)} — ساعت {form.time}
              </p>
              <p className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4 text-ink/35" />
                {form.treatment}
              </p>
            </div>
            <p className="mx-auto mt-5 max-w-[330px] rounded-[14px] bg-white px-4 py-3 text-[10.5px] leading-6 text-ink/45">
              این درخواست قطعی نیست؛ همکاران پذیرش برای تأیید نهایی نوبت با شما
              تماس می‌گیرند.
            </p>
            <button type="button" onClick={onClose} className="btn-dark mt-6 w-full">
              بستن
            </button>
          </div>
        ) : (
          <>
            <p className="text-[9px] font-medium tracking-[0.34em] text-ink/30">
              YU.MED DENTAL CARE
            </p>
            <h3 className="mt-2 text-[18px] font-extrabold text-ink">
              رزرو وقت ملاقات
            </h3>
            <p className="mt-2 max-w-[380px] text-[11px] leading-6 text-ink/45">
              فرم زیر را تکمیل کنید؛ همکاران ما برای تأیید نهایی نوبت با شما تماس
              می‌گیرند.
            </p>

            <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
              <label className="block">
                <span className="text-[11px] font-medium text-ink/55">
                  نام و نام خانوادگی
                </span>
                <input
                  ref={nameRef}
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder="مثلاً سارا محمدی"
                  className={fieldClass}
                />
                {errors.name && <span className={errorClass}>{errors.name}</span>}
              </label>

              <label className="block">
                <span className="text-[11px] font-medium text-ink/55">
                  شماره تماس
                </span>
                <input
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  inputMode="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className={fieldClass}
                />
                {errors.phone && <span className={errorClass}>{errors.phone}</span>}
              </label>

              <label className="block">
                <span className="text-[11px] font-medium text-ink/55">
                  نوع درمان
                </span>
                <div className="relative">
                  <select
                    value={form.treatment}
                    onChange={(event) => update('treatment', event.target.value)}
                    className={`${fieldClass} appearance-none pe-9`}
                  >
                    <option value="">انتخاب کنید…</option>
                    {treatments.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="مشاوره عمومی">مشاوره عمومی</option>
                  </select>
                  <span className="pointer-events-none absolute bottom-4 left-4 text-ink/35">
                    ▾
                  </span>
                </div>
                {errors.treatment && (
                  <span className={errorClass}>{errors.treatment}</span>
                )}
              </label>

              <label className="block">
                <span className="text-[11px] font-medium text-ink/55">
                  تاریخ مراجعه
                </span>
                <input
                  type="date"
                  value={form.date}
                  min={todayISO()}
                  onChange={(event) => update('date', event.target.value)}
                  className={fieldClass}
                />
                {form.date && !errors.date && (
                  <span className="mt-1.5 block text-[10.5px] text-ink/40">
                    {formatPersianDate(form.date)}
                  </span>
                )}
                {errors.date && <span className={errorClass}>{errors.date}</span>}
              </label>

              <div>
                <span className="text-[11px] font-medium text-ink/55">
                  ساعت مراجعه
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => update('time', slot)}
                      className={`rounded-[12px] border py-2.5 text-[11.5px] transition duration-300 ${
                        form.time === slot
                          ? 'border-ink bg-ink text-white'
                          : 'border-ink/10 bg-white text-ink/60 hover:border-ink/25'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {errors.time && <span className={errorClass}>{errors.time}</span>}
              </div>

              {status === 'error' && (
                <p className="rounded-[12px] bg-[#FBEDE9] px-4 py-3 text-[10.5px] leading-5 text-[#B4462F]">
                  ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید یا با شمارهٔ
                  ۰۲۱-۸۸۷۶۵۴۳۲ تماس بگیرید.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-dark mt-1 w-full disabled:opacity-60"
              >
                {status === 'sending' ? 'در حال ثبت…' : 'ثبت درخواست نوبت'}
              </button>

              <p className="flex items-center justify-center gap-2 text-[10px] text-ink/35">
                <Phone className="h-3.5 w-3.5" />
                یا با شمارهٔ ۰۲۱-۸۸۷۶۵۴۳۲ تماس بگیرید
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
