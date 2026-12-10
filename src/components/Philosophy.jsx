import Reveal from './Reveal'

const STRIP = [
  { img: '/images/strip-model1.webp', alt: 'مدل لومیِل با موهای صاف و درخشان' },
  { img: '/images/strip-bottle.webp', alt: 'روغن موی طلایی لومیِل', wine: true },
  { img: '/images/strip-tube.webp', alt: 'نرم‌کننده‌ی لومیِل', lav: true },
  { img: '/images/strip-model2.webp', alt: 'مدل لومیِل با موهای موج‌دار' },
]

export default function Philosophy() {
  return (
    <section className="philo" id="philosophy">
      <div className="shell">
        <div className="philo__top">
          <Reveal className="philo__media">
            <img
              className="philo__model"
              src="/images/philosophy-model.webp"
              alt="مدل لومیِل با موهای طلایی و حجم‌دار"
            />
          </Reveal>

          <Reveal className="philo__copy" delay={120}>
            <h2 className="philo__title">داستان ما</h2>
            <p className="philo__text">
              پیش از لومیِل، شب‌هایمان را صرف آزمودن <em>ماسک‌های خانگیِ عسل</em> می‌کردیم. آن‌جا
              بود که فهمیدیم درخشش نباید از <u>سیلیکون</u> بیاید؛ باید از مواد طبیعی‌ای بیاید که
              موهایت را شست‌وشو پس از شست‌وشو، واقعاً مراقبت کنند.
            </p>
          </Reveal>
        </div>

        <div className="strip">
          {STRIP.map((s) => (
            <div
              key={s.img}
              className={`strip__cell ${s.wine ? 'strip__cell--wine' : ''} ${
                s.lav ? 'strip__cell--lav' : ''
              }`}
            >
              <img src={s.img} alt={s.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
