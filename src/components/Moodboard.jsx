import Reveal from './Reveal'
import { HeartIcon } from './Icons'
import './moodboard.css'

export default function Moodboard() {
  return (
    <section className="section mood container" id="moodboard">
      <Reveal className="mood-card">
        <div className="mood-copy">
          <h2 className="mood-title">مودبورد ما</h2>
          <p className="mood-sub">موهای درخشان، روزهای آرام</p>
          <svg className="mood-wave" viewBox="0 0 96 14" aria-hidden="true">
            <path d="M2 9c9-9 17 9 26 0s17-9 26 0 17 9 26 0" />
          </svg>
          <HeartIcon size={22} />
        </div>
        <div className="mood-collage">
          <img
            src="/assets/collage.jpg"
            alt="کلاژ تصاویر الهام‌بخش لومیِل با عکس مدل‌ها و محصولات"
            loading="lazy"
          />
        </div>
      </Reveal>
    </section>
  )
}
