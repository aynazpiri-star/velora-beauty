import Reveal from './Reveal'
import { ArrowLeft } from './Icons'
import './story.css'

export default function Story() {
  return (
    <section className="section story container" id="story">
      <Reveal className="story-card">
        <div className="story-photo">
          <img src="/assets/story.jpg" alt="مدل لومیِل با موهای بلوند موج‌دار و درخشان" loading="lazy" />
        </div>
        <div className="story-copy">
          <h2 className="story-title">داستان ما</h2>
          <p>
            قبل از هر چیز، ما به زیبایی و سلامت موها اعتقاد داریم. با فرولاسیون‌های مغذی و عصاره عسل
            طبیعی، به شما کمک می‌کنیم موهایی سالم‌تر، قوی‌تر و درخشان‌تر داشته باشید.
          </p>
          <a className="btn" href="#moodboard">
            بیشتر بدانید
            <ArrowLeft />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
