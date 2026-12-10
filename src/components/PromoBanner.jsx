import { useCart } from '../context/CartContext'
import { byId } from '../data/products'
import { toman } from '../lib/format'
import { Bag } from './icons'

export default function PromoBanner() {
  const { add } = useCart()
  const oil = byId('golden-oil')

  return (
    <section className="promo" id="promo">
      <img
        className="promo__img"
        src="/images/promo-banner.webp"
        alt="روغن گل رز لومیِل روی سطح صورتی درخشان با مروارید و عینک"
        loading="lazy"
      />
      <div className="promo__scrim" aria-hidden="true" />

      <div className="promo__note">
        <b>روغن گل رز</b>
        مراقبت بیشتر و درخششی که تا شب می‌ماند
      </div>

      <div className="promo__inner">
        <h2 className="promo__title">
          دو قطره،
          <em>نهایت درخشش.</em>
        </h2>
        <p className="promo__text">
          روغن گل رز لومیِل با ویتامین E و عسل خام، درخششی طبیعی و بی‌وز به موهایت می‌بخشد؛ سبک،
          خوش‌بو و بدون چربی.
        </p>
        <div className="promo__buy">
          <button className="btn btn--ghost" onClick={() => add(oil)}>
            <Bag /> افزودن به سبد
          </button>
          <span className="pill">{toman(oil.price)}</span>
        </div>
      </div>
    </section>
  )
}
