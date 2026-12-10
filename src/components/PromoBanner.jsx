import { useCart } from '../context/CartContext'
import { byId } from '../data/products'
import { ArrowLeft } from './icons'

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

      <div className="promo__inner">
        <h2 className="promo__title">دو قطره، نهایت درخشش</h2>
        <p className="promo__text">محافظت عمیق، درخشش ماندگار</p>
        <button className="btn btn--wine" onClick={() => add(oil)}>
          همین حالا خرید کنید
          <ArrowLeft />
        </button>
      </div>
    </section>
  )
}
