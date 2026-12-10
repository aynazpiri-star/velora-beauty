import { FEATURED } from '../data/products'
import { ArrowLeft } from './Icons'
import './hero.css'

export default function Hero({ onOpenProduct }) {
  return (
    <section className="hero container" id="top">
      <div className="hero-media">
        <img src="/assets/hero.jpg" alt="مدل لومیِل با موهای بلند و موج‌دار در حال برس‌کشیدن موها" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <h1>
            موهایی درخشان،
            <span>روزهای آرام</span>
          </h1>
          <a className="btn" href="#products">
            خرید کنید
            <ArrowLeft />
          </a>
        </div>

        <div className="hero-badge">
          <button type="button" className="btn hero-badge__btn" onClick={() => onOpenProduct(FEATURED.shampoo)}>
            خرید
            <ArrowLeft size={13} />
          </button>
          <span className="hero-badge__label">با عصاره عسل</span>
          <span className="hero-badge__image">
            <img src="/assets/badge.jpg" alt="شامپو لومیِل با عصاره عسل" />
          </span>
        </div>
      </div>
    </section>
  )
}
