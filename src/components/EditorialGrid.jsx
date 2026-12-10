import { FEATURED } from '../data/products'
import { formatPrice } from '../lib/format'
import Reveal from './Reveal'
import './editorial.css'

export default function EditorialGrid({ onAdd, onOpenProduct }) {
  const { oil, volume } = FEATURED

  return (
    <section className="section editorial container" aria-label="پیشنهادهای ویژه لومیِل">
      <div className="editorial-grid">
        <Reveal className="ed-card ed-card--photo">
          <img
            src="/assets/ed4.jpg"
            alt="مدل لومیِل نشسته روی یک محصول بزرگ لومیِل"
            loading="lazy"
          />
        </Reveal>

        <Reveal className="ed-card ed-card--lavender" delay={80}>
          <img className="ed-product" src={volume.image} alt={volume.name} loading="lazy" />
          <h3 className="ed-title">قدم اول برای موهای سالم</h3>
          <p className="ed-sub">درخشندگی و شادابی طبیعی</p>
          <button type="button" className="btn ed-btn ed-btn--blob" onClick={() => onOpenProduct(volume)}>
            مشاهده بیشتر
          </button>
        </Reveal>

        <Reveal className="ed-card ed-card--maroon" delay={160}>
          <img className="ed-product" src={oil.image} alt={oil.name} loading="lazy" />
          <p className="ed-price">{formatPrice(oil.price).replace(' تومان', '')}</p>
          <p className="ed-sub">تجربه لطافت بی‌نظیر</p>
          <button type="button" className="btn btn--light ed-btn" onClick={() => onAdd(oil)}>
            افزودن به سبد خرید
          </button>
        </Reveal>

        <Reveal className="ed-card ed-card--photo" delay={240}>
          <img
            src="/assets/ed1.jpg"
            alt="مدل لومیِل در حال نگه‌داشتن چهار محصول مراقبت از مو"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
