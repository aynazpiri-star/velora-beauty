import { useState } from 'react'
import Reveal from './Reveal'
import { Heart, Mail, Instagram, Phone } from './icons'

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
      <p className="news__hint">برای دریافت جدیدترین اخبار و تخفیف‌ها</p>
      <div className="news__row">
        <input
          className={`news__input ${state && !state.ok ? 'err' : ''}`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setState(null)
          }}
          placeholder="ایمیل خود را وارد کنید..."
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
          <Reveal className="contact__info">
            <h2 className="contact__title">تماس با ما</h2>
            <p className="contact__sub">
              همیشه در کنار شما هستیم
              <Heart />
            </p>

            <div className="contact__cols">
              <div className="contact__block">
                <Mail />
                <h4>ایمیل</h4>
                <a href="mailto:info@lumiel.com" dir="ltr">
                  info@lumiel.com
                </a>
              </div>

              <div className="contact__block">
                <Instagram />
                <h4>اینستاگرام</h4>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" dir="ltr">
                  @lumiel.ir
                </a>
              </div>

              <div className="contact__block">
                <Phone />
                <h4>تلفن</h4>
                <a href="tel:+982112245478">۰۲۱-۱۲۲۴۵۴۷۸</a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact__news" delay={120}>
            <h3 className="contact__newsTitle">عضویت در خبرنامه</h3>
            <Newsletter />
          </Reveal>
        </div>

        <div className="wordmark">
          <span className="wordmark__text" aria-label="lumiel">
            lumiel
          </span>
          <img className="wordmark__tube" src="/images/footer-tube.webp" alt="سرم درخشش لومیِل" />
        </div>

        <div className="contact__foot">
          <nav>
            <a href="#shop">فروشگاه</a>
            <a href="#philosophy">درباره ما</a>
            <a href="#contact">تماس با ما</a>
          </nav>
          <span>© ۲۰۲۶ lumiel. تمامی حقوق محفوظ است.</span>
        </div>
      </div>
    </section>
  )
}
