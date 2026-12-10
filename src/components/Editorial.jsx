import { useCart } from '../context/CartContext'
import { byId } from '../data/products'
import { money } from '../lib/format'
import Reveal from './Reveal'

export default function Editorial() {
  const { add } = useCart()
  const oil = byId('golden-oil')
  const shampoo = byId('repair-shampoo')

  return (
    <section className="editorial" id="leave-in">
      <div className="shell">
        <div className="edgrid">
          <Reveal className="edcell">
            <img
              src="/images/ed-model-a.webp"
              alt="مدل لومیِل در حال نگه‌داشتن محصولات مراقبت مو"
              loading="lazy"
            />
          </Reveal>

          <Reveal className="edcell edcell--wine" delay={90}>
            <img className="edcell__bottle" src="/images/p-oil.webp" alt="" aria-hidden="true" />
            <p className="edcell__num">
              {money(oil.price)}
              <span className="edcell__unit">تومان</span>
            </p>
            <p className="edcell__label">تجربه لطافت بی‌نظیر</p>
            <button className="pill" onClick={() => add(oil)}>
              افزودن به سبد خرید
            </button>
          </Reveal>

          <Reveal className="edcell edcell--lav" delay={170}>
            <img
              className="edcell__bottle"
              src="/images/p-shampoo.webp"
              alt=""
              aria-hidden="true"
            />
            <p className="edcell__kicker">قدم اول برای موهای سالم</p>
            <p className="edcell__label">در شست‌وشو موها را نرم و لطیف کنید.</p>
            <button className="pill pill--dark" onClick={() => add(shampoo)}>
              مشاهده بیشتر
            </button>
          </Reveal>

          <Reveal className="edcell" delay={250}>
            <img
              src="/images/ed-model-d.webp"
              alt="مدل لومیِل در حال استراحت روی استوانه‌ی لومیِل"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
