import { useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import { BagIcon, ChevronLeft, ChevronRight } from './Icons'
import './products.css'

export default function ProductSection({ onOpenProduct, onAdd }) {
  const [active, setActive] = useState('all')
  const trackRef = useRef(null)

  const products = useMemo(
    () => (active === 'all' ? PRODUCTS : PRODUCTS.filter((product) => product.category === active)),
    [active],
  )

  // Every filter starts at the beginning of the list instead of keeping the previous scroll offset.
  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollLeft = 0
  }, [active])

  const scrollSlider = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.product-card')
    const step = card ? card.getBoundingClientRect().width + 14 : track.clientWidth * 0.8
    const isRtl = getComputedStyle(track).direction === 'rtl'
    // In RTL, a positive scrollLeft offset moves toward the start of the list.
    track.scrollBy({ left: direction * step * (isRtl ? 1 : -1), behavior: 'smooth' })
  }

  return (
    <section className="section products container" id="products">
      <Reveal className="products-head">
        <div className="filters" role="tablist" aria-label="دسته‌بندی محصولات">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active === category.id}
              className={`filter${active === category.id ? ' is-active' : ''}`}
              onClick={() => setActive(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="products-row">
        <button
          type="button"
          className="slider-arrow slider-arrow--start"
          onClick={() => scrollSlider(1)}
          aria-label="محصولات قبلی"
        >
          <ChevronRight />
        </button>

        <div className="slider" ref={trackRef}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={onOpenProduct} onAdd={onAdd} />
          ))}
        </div>

        <button
          type="button"
          className="slider-arrow slider-arrow--end"
          onClick={() => scrollSlider(-1)}
          aria-label="محصولات بعدی"
        >
          <ChevronLeft />
        </button>
      </div>

      <Reveal className="ship-wrap">
        <span className="ship-pill">
          <BagIcon />
          با خرید بالای ۵۰۰ هزار تومان ارسال رایگان
        </span>
      </Reveal>
    </section>
  )
}
