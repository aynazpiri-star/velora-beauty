import { useMemo, useRef, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import { ArrowRight, ArrowLeft, Chevron } from './icons'

export default function Shop({ onOpen }) {
  const [cat, setCat] = useState('all')
  const trackRef = useRef(null)

  const list = useMemo(
    () => (cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)),
    [cat],
  )

  const scroll = (dir) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: 'smooth' })
  }

  return (
    <section className="shop" id="shop">
      <div className="shell">
        <Reveal className="shop__head">
          <div className="tabs" role="tablist" aria-label="دسته‌بندی محصولات">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                className={`tab ${cat === c.id ? 'active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="arrows">
            <button className="arrow" onClick={() => scroll(1)} aria-label="محصولات قبلی">
              <ArrowRight />
            </button>
            <button className="arrow" onClick={() => scroll(-1)} aria-label="محصولات بعدی">
              <ArrowLeft />
            </button>
          </div>
        </Reveal>
      </div>

      <div className="shell">
        <div className="track" ref={trackRef} key={cat}>
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} onOpen={onOpen} delay={i * 55} />
          ))}
        </div>
      </div>

      <div className="shop__foot">
        <a className="pill pill--dark" href="#philosophy">
          روتین کامل <Chevron />
        </a>
      </div>
    </section>
  )
}
