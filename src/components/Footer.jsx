import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api.js'
import Logo from './Logo.jsx'
import { ClockIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TelegramIcon, WhatsappIcon } from './Icons.jsx'

const galleryImages = [
  { src: '/images/products/d2.jpg', alt: 'ترکیب گل‌های تیره در گلدان' },
  { src: '/images/products/p1.jpg', alt: 'دسته‌گل پیونی صورتی' },
  { src: '/images/gallery/g2.jpg', alt: 'گل‌های لاله در نور کم' },
  { src: '/images/products/p5.jpg', alt: 'دسته‌گل با پس‌زمینه تیره' },
  { src: '/images/products/d7.jpg', alt: 'رزهای سفید روی میز' },
  { src: '/images/products/p7.jpg', alt: 'ترکیب گل‌های فصلی' },
]

const socials = [
  { label: 'اینستاگرام', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'تلگرام', href: 'https://telegram.org', Icon: TelegramIcon },
  { label: 'واتس‌اپ', href: 'https://wa.me/982122648800', Icon: WhatsappIcon },
]

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setError('')
    try {
      await api.newsletter(email)
      setStatus('done')
      setEmail('')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <p className="border border-[var(--line)] px-4 py-3 text-[12.5px] text-pink">
        از همراهی شما سپاسگزاریم؛ اولین خبرهای فصل برایتان فرستاده می‌شود.
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="mt-5">
      <div className="flex items-stretch border border-[var(--line)] bg-[#0e080b]">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="نشانی ایمیل شما"
          aria-label="نشانی ایمیل"
          className="w-full bg-transparent px-4 py-3 text-[13px] text-ivory outline-none placeholder:text-ivory/25"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="shrink-0 bg-ivory px-5 text-[12px] text-ink transition-colors hover:bg-pink disabled:opacity-50"
        >
          {status === 'loading' ? '…' : 'عضویت'}
        </button>
      </div>
      {status === 'error' && <p className="mt-2 text-[11.5px] text-rose">{error}</p>}
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)]">
      <div className="shell grid gap-11 py-14 md:grid-cols-2 lg:grid-cols-[1.05fr_0.95fr_1.1fr] lg:gap-16 lg:py-16">
        <div>
          <Logo withFlourish />
          <p className="mt-5 max-w-sm text-[12.5px] leading-[2.1] text-ivory/50">
            دنیایی از گل‌های خاص و ترکیب‌های هنرمندانه؛ جایی که هر دسته‌گل با عشق و توجه به جزئیات خلق
            می‌شود.
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            {socials.map(({ label, href, Icon }) => (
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

        <div>
          <h3 className="title-naskh text-[15px] text-ivory/85">ارتباط با ما</h3>
          <ul className="mt-5 space-y-4 text-[12.5px] leading-relaxed text-ivory/55">
            <li className="flex gap-3">
              <PinIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
              <span>
                <span className="block text-[10.5px] text-ivory/35">آدرس فروشگاه</span>
                تهران، خیابان فرشته، پلاک ۱۷، طبقه همکف
              </span>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
              <span>
                <span className="block text-[10.5px] text-ivory/35">شماره تماس</span>
                <a href="tel:+982122648800" className="transition-colors hover:text-pink">
                  ۰۲۱ ۲۲۶۴ ۸۸۰۰
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <MailIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
              <span>
                <span className="block text-[10.5px] text-ivory/35">ایمیل</span>
                <a href="mailto:hello@maisonpeonia.ir" className="transition-colors hover:text-pink" dir="ltr">
                  hello@maisonpeonia.ir
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-rose" />
              <span>
                <span className="block text-[10.5px] text-ivory/35">ساعات کاری</span>
                همه‌روزه، ۱۰:۰۰ تا ۲۰:۰۰
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="title-naskh text-[15px] text-ivory/85">همراه دنیای گل‌های ما باشید</h3>
          <p className="mt-4 text-[12.5px] leading-[2.1] text-ivory/50">
            برای اطلاع از مجموعه‌های جدید، پیشنهادهای ویژه و تازه‌ترین گل‌های فصل، عضو خبرنامه ما شوید.
          </p>
          <NewsletterForm />
        </div>
      </div>

      {/* horizontal floral gallery strip */}
      <div className="grid grid-cols-3 gap-[2px] md:grid-cols-6">
        {galleryImages.map((image) => (
          <div key={image.src} className="group relative aspect-[4/5] overflow-hidden">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover opacity-65 transition-all duration-700 group-hover:scale-105 group-hover:opacity-95"
            />
            <span className="pointer-events-none absolute inset-0 bg-[#0B0709]/25 transition-opacity duration-700 group-hover:opacity-0" />
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-[11px] text-ivory/35 md:flex-row">
          <p>© ۲۰۲۶ Maison Peonia — تمام حقوق این مجموعه محفوظ است.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-pink">
              حریم خصوصی
            </Link>
            <Link to="/terms" className="transition-colors hover:text-pink">
              قوانین و مقررات
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
