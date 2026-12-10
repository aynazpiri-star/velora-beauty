import { useState } from 'react'
import Reveal from './Reveal'
import { HeartIcon, InstagramIcon, MailIcon, PhoneIcon } from './Icons'
import './contact.css'

const CONTACTS = [
  { icon: MailIcon, label: 'ایمیل', value: 'info@lumiel.com', href: 'mailto:info@lumiel.com' },
  {
    icon: InstagramIcon,
    label: 'اینستاگرام',
    value: '@lumiel.ir',
    href: 'https://instagram.com/lumiel.ir',
  },
  { icon: PhoneIcon, label: 'تلفن', value: '۰۲۱-۱۲۳۴۵۶۷۸', href: 'tel:+982112345678' },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function ContactNewsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const submit = (event) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('error')
      return
    }
    try {
      const saved = JSON.parse(window.localStorage.getItem('lumiel-newsletter') || '[]')
      const list = Array.isArray(saved) ? saved : []
      window.localStorage.setItem('lumiel-newsletter', JSON.stringify([...new Set([...list, email.trim()])]))
    } catch {
      /* subscription still counts for this session */
    }
    setEmail('')
    setStatus('sent')
  }

  return (
    <section className="section contact container" id="contact">
      <Reveal className="contact-card">
        <div className="contact-newsletter">
          <h2 className="contact-title">عضویت در خبرنامه</h2>
          <p className="contact-sub">برای دریافت جدیدترین اخبار و تخفیف‌ها</p>
          <form className="newsletter-form" onSubmit={submit} noValidate>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              placeholder="ایمیل خود را وارد کنید..."
              aria-label="ایمیل برای عضویت در خبرنامه"
              dir="ltr"
            />
            <button type="submit" className="btn">
              عضویت
            </button>
          </form>
          {status === 'sent' && (
            <p className="newsletter-note is-ok">ایمیل شما ثبت شد؛ ممنون از همراهی شما ♡</p>
          )}
          {status === 'error' && (
            <p className="newsletter-note is-error">لطفاً یک ایمیل معتبر وارد کنید.</p>
          )}
        </div>

        <ul className="contact-list">
          {CONTACTS.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <span className="contact-icon">
                <Icon />
              </span>
              <span className="contact-meta">
                <span className="contact-label">{label}</span>
                <a href={href} className="contact-value">
                  {value}
                </a>
              </span>
            </li>
          ))}
        </ul>

        <div className="contact-intro">
          <h2 className="contact-title">تماس با ما</h2>
          <p className="contact-heart">
            همیشه در کنار شما هستیم
            <HeartIcon size={18} />
          </p>
        </div>
      </Reveal>
    </section>
  )
}
