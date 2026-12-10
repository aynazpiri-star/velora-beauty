import Reveal from './Reveal'

const POLAROIDS = [
  { img: '/images/mb-model1.webp', w: 15, left: '1%', top: '24%', rot: -7, ratio: '1 / 1.18', cap: 'صبح‌های آرام' },
  { img: '/images/mb-products.webp', w: 18, left: '14%', top: '3%', rot: 5, ratio: '1.05 / 1', cap: 'میز آرایش' },
  { img: '/images/mb-hair.webp', w: 15, left: '40%', top: '9%', rot: -3, ratio: '1 / 1.12', cap: 'موج‌های نرم' },
  { img: '/images/mb-model2.webp', w: 18, left: '58%', top: '8%', rot: 5, ratio: '1 / 1.06', cap: 'همیشه لومیِل' },
  { img: '/images/col2-touch.webp', w: 16, left: '74%', top: '46%', rot: 6, ratio: '1 / 1.1', cap: 'لمس نهایی' },
  { img: '/images/strip-model1.webp', w: 13, left: '24%', top: '60%', rot: -4, ratio: '1 / 1.2', cap: 'شست‌وشوی ملایم' },
]

export default function Moodboard() {
  return (
    <section className="mood" id="inspiration">
      <div className="shell">
        <Reveal className="mood__head">
          <h2 className="mood__title">
            <span>the moodboard</span>
            مودبورد ما
          </h2>
          <p className="mood__sub">موهای درخشان، روزهای آرام</p>
        </Reveal>
      </div>

      <div className="collage">
        {POLAROIDS.map((p, i) => (
          <figure
            key={p.img}
            className="polaroid"
            style={{
              width: `${p.w}%`,
              left: p.left,
              top: p.top,
              transform: `rotate(${p.rot}deg)`,
              zIndex: 2 + (i % 3),
            }}
          >
            <img src={p.img} alt={p.cap} style={{ aspectRatio: p.ratio }} loading="lazy" />
            <figcaption>{p.cap}</figcaption>
          </figure>
        ))}

        <span className="tape" style={{ left: '22%', top: '2%', transform: 'rotate(-8deg)' }} />
        <span className="tape" style={{ left: '47%', top: '8%', transform: 'rotate(6deg)' }} />

        <div className="note" style={{ left: '32%', top: '43%', transform: 'rotate(-3deg)' }}>
          حجم، پرش، عسلی
        </div>

        <div className="paper" style={{ left: '66%', top: '42%', transform: 'rotate(3deg)', width: '18%' }}>
          <h3>درخشش عسلی، همیشه</h3>
          <p>lumiel haircare</p>
        </div>
      </div>
    </section>
  )
}
