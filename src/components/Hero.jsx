import { useCart } from '../context/CartContext'
import { byId } from '../data/products'
import { ArrowLeft } from './icons'

export default function Hero() {
  const { add } = useCart()
  const oil = byId('golden-oil')

  return (
    <section className="hero" id="top">
      <div className="hero__glow" />
      <span className="hero__word" aria-hidden="true">
        lumiel
      </span>

      <img
        className="hero__model"
        src="/images/hero-model.webp"
        alt="مدل لومیِل در حال برس‌کشیدن موهای بلند و درخشان"
      />

      <div className="hero__badge">
        <span className="hero__badge-thumb">
          <img src="/images/p-oil.webp" alt="" />
        </span>
        <span className="hero__badge-text">با عصاره عسل</span>
        <button
          className="hero__badge-go"
          aria-label="افزودن روغن موی طلایی به سبد"
          onClick={() => add(oil)}
        >
          <ArrowLeft />
        </button>
      </div>

      <div className="hero__aside">
        <p className="hero__slogan">موهایی درخشان، روزهای آرام</p>
        <a className="btn btn--wine" href="#shop">
          خرید کنید
          <ArrowLeft />
        </a>
      </div>
    </section>
  )
}
