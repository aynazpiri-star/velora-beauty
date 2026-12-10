import Reveal from './Reveal'
import { ArrowLeft } from './icons'

export default function Philosophy() {
  return (
    <section className="philo" id="philosophy">
      <div className="shell">
        <div className="philo__top">
          <Reveal className="philo__copy">
            <h2 className="philo__title">داستان ما</h2>
            <p className="philo__text">
              قبل از هر چیز، ما به <em>زیبایی و سلامت موها</em> اعتقاد داریم. با فرمولاسیون‌های
              مغذی و <u>عصاره عسل طبیعی</u>، به شما کمک می‌کنیم موهایی سالم‌تر، قوی‌تر و
              درخشان‌تر داشته باشید.
            </p>
            <a className="btn btn--wine philo__cta" href="#shop">
              بیشتر بدانید
              <ArrowLeft />
            </a>
          </Reveal>

          <Reveal className="philo__media" delay={120}>
            <img
              className="philo__model"
              src="/images/philosophy-model.webp"
              alt="مدل لومیِل با موهای طلایی و حجم‌دار"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
