import { useCart } from '../context/CartContext'
import { byId } from '../data/products'
import { toman } from '../lib/format'
import Reveal from './Reveal'
import { Chevron } from './icons'

export default function Editorial() {
  const { add } = useCart()
  const oil = byId('golden-oil')

  return (
    <section className="editorial" id="leave-in">
      <div className="shell">
        <Reveal>
          <h2 className="editorial__title">
            مراقب موهایت باش، <u>شست‌وشو پس از شست‌وشو</u>.
          </h2>
        </Reveal>

        <div className="edgrid">
          <Reveal className="edcell">
            <img src="/images/ed-model-a.webp" alt="مدل لومیِل در حال استفاده از محصول" loading="lazy" />
          </Reveal>

          <Reveal className="edcell edcell--wine" delay={90}>
            <img className="edcell__bottle" src="/images/p-oil.webp" alt="" aria-hidden="true" />
            <p className="edcell__num">۲۲۹°</p>
            <p className="edcell__kicker">لِیو-این را کشف کن</p>
            <p className="edcell__label">برای موهای نرم و درخشان، هر روز.</p>
            <div className="edcell__row">
              <button className="pill" onClick={() => add(oil)}>
                افزودن به سبد <Chevron />
              </button>
              <span className="edcell__price">{toman(oil.price)}</span>
            </div>
          </Reveal>

          <Reveal className="edcell edcell--lav" delay={170}>
            <img
              className="edcell__bottle"
              src="/images/p-shampoo.webp"
              alt=""
              aria-hidden="true"
            />
            <p className="edcell__kicker">قدم یکم</p>
            <p className="edcell__label">
              همه‌چیز با یک شست‌وشوی خوب شروع می‌شود؛ پاک‌سازی ملایم، درخشش طبیعی.
            </p>
            <div className="edcell__row">
              <a className="pill" href="#shop">
                دیدن شامپو
              </a>
            </div>
          </Reveal>

          <Reveal className="edcell" delay={250}>
            <img src="/images/ed-model-d.webp" alt="مدل لومیِل در حال استراحت" loading="lazy" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
