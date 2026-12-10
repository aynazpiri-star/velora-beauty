import { FEATURED } from '../data/products'
import Reveal from './Reveal'
import { ArrowLeft } from './Icons'
import './promo.css'

export default function PromoBanner({ onOpenProduct }) {
  return (
    <section className="section promo container" aria-label="پیشنهاد ویژه لومیِل">
      <Reveal className="promo-card">
        <img className="promo-bg" src="/assets/promo.jpg" alt="" aria-hidden="true" loading="lazy" />
        <div className="promo-copy">
          <h2>دو قطره، نهایت درخشش</h2>
          <p>محافظت عمیق، درخشش ماندگار</p>
          <button type="button" className="btn" onClick={() => onOpenProduct(FEATURED.shampoo)}>
            همین حالا خرید کنید
            <ArrowLeft />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
