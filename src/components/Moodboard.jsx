import Reveal from './Reveal'
import { Heart } from './icons'

const POLAROIDS = [
  { img: '/images/mb-model1.webp', w: 22, left: '0%', top: '6%', rot: -5, ratio: '1 / 1.08' },
  { img: '/images/mb-products.webp', w: 21, left: '24%', top: '0%', rot: 4, ratio: '1 / 1.06' },
  { img: '/images/mb-hair.webp', w: 21, left: '47%', top: '8%', rot: -3, ratio: '1 / 1.1' },
  { img: '/images/mb-model2.webp', w: 23, left: '70%', top: '3%', rot: 5, ratio: '1 / 1.05' },
]

export default function Moodboard() {
  return (
    <section className="mood" id="inspiration">
      <div className="shell">
        <Reveal className="mood__head">
          <h2 className="mood__title">مودبورد ما</h2>
          <p className="mood__sub">
            موهای درخشان، روزهای آرام
            <svg className="mood__squiggle" viewBox="0 0 120 14" aria-hidden="true">
              <path
                d="M2 9c9-7 15 4 24-1s14 5 23 0 15 4 24-1 14 4 23-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <Heart className="mood__heart" />
          </p>
        </Reveal>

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
              <img src={p.img} alt="" style={{ aspectRatio: p.ratio }} loading="lazy" />
            </figure>
          ))}

          <span className="tape tape--yellow" style={{ left: '25%', top: '-1%', transform: 'rotate(-8deg)' }} />
          <span className="tape tape--pink" style={{ left: '48%', top: '5%', transform: 'rotate(6deg)' }} />
          <span className="tape tape--purple" style={{ left: '71%', top: '0%', transform: 'rotate(-5deg)' }} />

          <div className="note" style={{ left: '29%', top: '4%', transform: 'rotate(-4deg)' }}>
            big, bouncy, honey
          </div>

          <div className="paper paper--sticker" style={{ left: '63%', top: '66%', transform: 'rotate(4deg)' }}>
            made with honey <Heart />
          </div>
        </div>
      </div>
    </section>
  )
}
