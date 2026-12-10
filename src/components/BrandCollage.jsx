import Reveal from './Reveal'

const CARDS = [
  { img: '/images/col-hairtop.webp', w: 13, left: '4%', top: '0%', rot: -6, ratio: '1.3 / 1' },
  { img: '/images/col-model-hold.webp', w: 15, left: '47%', top: '1%', rot: 4, ratio: '1 / 1.1' },
  { img: '/images/col-tube-pink.webp', w: 9, left: '64%', top: '4%', rot: -8, ratio: '1 / 1.6' },
  { img: '/images/col2-shelf.webp', w: 15, left: '76%', top: '0%', rot: 5, ratio: '1 / 1.08' },
  { img: '/images/col-model-brush.webp', w: 15, left: '8%', top: '30%', rot: -4, ratio: '1 / 1.05' },
  { img: '/images/col-jar.webp', w: 10, left: '31%', top: '33%', rot: 3, ratio: '1 / 1' },
  { img: '/images/col2-live.webp', w: 14, left: '55%', top: '31%', rot: -4, ratio: '1 / 1.05' },
  { img: '/images/col-flatlay.webp', w: 15, left: '71%', top: '29%', rot: 6, ratio: '1 / 1.1' },
  { img: '/images/col-jewelry.webp', w: 15, left: '3%', top: '62%', rot: 5, ratio: '1 / 1.05' },
  { img: '/images/col-bottle-orange.webp', w: 9, left: '21%', top: '57%', rot: -10, ratio: '1 / 1.7' },
  { img: '/images/col2-touch.webp', w: 15, left: '33%', top: '60%', rot: -3, ratio: '1 / 1.05' },
  { img: '/images/col2-bottle.webp', w: 7, left: '51%', top: '55%', rot: 7, ratio: '1 / 2.2' },
]

export default function BrandCollage() {
  return (
    <section className="mood" aria-label="گالری برند لومیِل">
      <div className="collage collage--brand">
        {CARDS.map((c, i) => (
          <figure
            key={c.img}
            className="polaroid"
            style={{
              width: `${c.w}%`,
              left: c.left,
              top: c.top,
              transform: `rotate(${c.rot}deg)`,
              zIndex: 2 + (i % 4),
              padding: '6px 6px 10px',
            }}
          >
            <img src={c.img} alt="گالری لومیِل" style={{ aspectRatio: c.ratio }} loading="lazy" />
          </figure>
        ))}

        <div
          className="paper"
          style={{ left: '22%', top: '2%', transform: 'rotate(-2deg)', width: '20%', zIndex: 8 }}
        >
          <h3>درخشش عسلی، همیشه</h3>
          <p>lumiel haircare</p>
        </div>

        <div
          className="paper"
          style={{ left: '61%', top: '66%', transform: 'rotate(4deg)', width: '17%', zIndex: 8 }}
        >
          <h3>ساخته‌شده با عسل</h3>
          <p>خالص و طبیعی</p>
        </div>

        <div className="sticker-round" style={{ left: '43%', top: '47%' }}>
          <span>
            lumiel
            <small>HAIR CARE</small>
          </span>
        </div>

        <div className="note" style={{ left: '6%', top: '44%', transform: 'rotate(-4deg)' }}>
          حجم
        </div>
        <div className="note" style={{ left: '82%', top: '55%', transform: 'rotate(3deg)' }}>
          قفسه‌ی محبوبت
        </div>
      </div>
    </section>
  )
}
