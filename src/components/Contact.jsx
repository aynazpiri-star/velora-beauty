import { useState } from 'react'
import Reveal from './Reveal'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setState({ ok: false, text: 'یک ایمیل معتبر وارد کن، مثلاً name@example.com' })
      return
    }
    setState({ ok: true, text: 'عضویتت ثبت شد؛ اولین خبر لومیِل برایت می‌رسد.' })
    setEmail('')
  }

  return (
    <form className="news" onSubmit={submit} noValidate>
      <p className="news__hint">
        به خبرنامه‌ی لومیِل بپیوند تا از محصولات تازه و تخفیف‌ها پیش از همه باخبر شوی.
      </p>
      <div className="news__row">
        <input
          className={`news__input ${state && !state.ok ? 'err' : ''}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setState(null)
          }}
          placeholder="ایمیل خود را وارد کنید"
          aria-label="ایمیل برای عضویت در خبرنامه"
          dir="ltr"
        />
        <button className="btn btn--wine btn--sm" type="submit">
          عضویت
        </button>
      </div>
      {state && <p className={`news__msg ${state.ok ? '' : 'err'}`}>{state.text}</p>}
    </form>
  )
}

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell">
        <div className="contact__head">
          <Reveal>
            <h2 className="contact__title">تماس با ما</h2>
            <div className="contact__block">
              <h4>ایمیل</h4>
              <a href="mailto:hello@lumiel.com" dir="ltr">
                hello@lumiel.com
              </a>
            </div>
            <Newsletter />
          </Reveal>

          <Reveal className="contact__block" delay={100}>
            <h4>اینستاگرام</h4>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" dir="ltr">
              @lumiel.hair
            </a>
          </Reveal>

          <Reveal className="contact__block" delay={180}>
            <h4>تلفن</h4>
            <a href="tel:+982188888888">۰۲۱ ۸۸۸۸ ۸۸۸۸</a>
          </Reveal>
        </div>

        <div className="wordmark">
          <span className="wordmark__text" aria-label="lumiel">
            lumiel
          </span>
          <img className="wordmark__tube" src="/images/footer-tube.webp" alt="سرم درخشش لومیِل" />
        </div>

        <div className="contact__foot">
          <span>© ۲۰۲۶ لومیِل هیرکر — تمام حقوق محفوظ است</span>
          <nav>
            <a href="#shop">محصولات</a>
            <a href="#inspiration">الهام‌بخش</a>
            <a href="#contact">ارسال و مرجوعی</a>
          </nav>
        </div>
      </div>
    </section>
  )
}
