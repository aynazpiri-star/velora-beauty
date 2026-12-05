import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import {
  CheckIcon,
  ClockIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TelegramIcon,
  WhatsappIcon,
} from '../components/Icons.jsx'
import { api } from '../lib/api.js'

const initialForm = { name: '', phone: '', email: '', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const setField = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await api.contact(form)
      setStatus('done')
      setForm(initialForm)
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="تماس با ما"
        title="گفت‌وگو با Maison Peonia"
        description="برای سفارش‌های خاص، هماهنگی مراسم یا هر پرسشی درباره گل‌ها، از راه‌های زیر با ما در ارتباط باشید."
      />

      <section className="shell py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <PinIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
                <div>
                  <p className="text-[10.5px] text-ivory/35">آدرس فروشگاه</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory/70">
                    تهران، خیابان فرشته، پلاک ۱۷، طبقه همکف
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <PhoneIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
                <div>
                  <p className="text-[10.5px] text-ivory/35">شماره تماس</p>
                  <a
                    href="tel:+982122648800"
                    className="mt-1 block text-[13px] text-ivory/70 transition-colors hover:text-pink"
                  >
                    ۰۲۱ ۲۲۶۴ ۸۸۰۰
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MailIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
                <div>
                  <p className="text-[10.5px] text-ivory/35">ایمیل</p>
                  <a
                    href="mailto:hello@maisonpeonia.ir"
                    dir="ltr"
                    className="mt-1 block text-[13px] text-ivory/70 transition-colors hover:text-pink"
                  >
                    hello@maisonpeonia.ir
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
                <div>
                  <p className="text-[10.5px] text-ivory/35">ساعات کاری</p>
                  <p className="mt-1 text-[13px] text-ivory/70">همه‌روزه، ۱۰:۰۰ تا ۲۰:۰۰</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 border-t border-[var(--line-soft)] pt-6">
              <p className="text-[10.5px] text-ivory/35">ما را در شبکه‌های اجتماعی دنبال کنید</p>
              <div className="mt-4 flex items-center gap-2.5">
                {[
                  { label: 'اینستاگرام', href: 'https://instagram.com', Icon: InstagramIcon },
                  { label: 'تلگرام', href: 'https://telegram.org', Icon: TelegramIcon },
                  { label: 'واتس‌اپ', href: 'https://wa.me/982122648800', Icon: WhatsappIcon },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-ivory/55 transition-colors hover:border-rose/70 hover:text-pink"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {status === 'done' ? (
            <div className="flex flex-col items-center justify-center border border-[var(--line)] bg-[#100a0d] px-6 py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-rose/50 text-pink">
                <CheckIcon className="h-5 w-5" />
              </span>
              <h2 className="title-naskh mt-5 text-2xl">پیام شما دریافت شد</h2>
              <p className="mt-3 max-w-sm text-[12.5px] leading-[2] text-ivory/50">
                در اولین فرصت در ساعات کاری به پیام شما پاسخ می‌دهیم.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost mt-7">
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="border border-[var(--line)] bg-[#100a0d] p-6 md:p-8">
              <h2 className="title-naskh text-lg text-ivory/90">پیام خود را بنویسید</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="lbl" htmlFor="contact-name">
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={setField('name')}
                    className="field"
                    placeholder="نام شما"
                  />
                </div>
                <div>
                  <label className="lbl" htmlFor="contact-phone">
                    شماره تماس
                  </label>
                  <input
                    id="contact-phone"
                    value={form.phone}
                    onChange={setField('phone')}
                    className="field"
                    placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                    inputMode="tel"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="lbl" htmlFor="contact-email">
                    ایمیل (اختیاری)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={setField('email')}
                    className="field"
                    placeholder="name@example.com"
                    dir="ltr"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="lbl" htmlFor="contact-message">
                    متن پیام
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={setField('message')}
                    className="field resize-none"
                    placeholder="درباره چه چیزی می‌خواهید گفت‌وگو کنیم؟"
                  />
                </div>
              </div>

              {error && <p className="mt-4 border border-rose/40 px-4 py-3 text-[12.5px] text-rose">{error}</p>}

              <button type="submit" disabled={status === 'sending'} className="btn btn-solid mt-6 w-full sm:w-auto">
                {status === 'sending' ? 'در حال ارسال…' : 'ارسال پیام'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
