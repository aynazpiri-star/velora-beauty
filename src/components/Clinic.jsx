import { clinicFeatures } from '../data/content';
import { ArrowLeft, iconMap } from './icons';
import StatsBar from './StatsBar';

export default function Clinic({ onBook, onTour }) {
  return (
    <section className="clinic" id="clinic" aria-labelledby="clinic-title">
      <div className="clinic__grid">
        <div className="clinic__copy" data-reveal>
          <div className="sec-label sec-label--dark">
            <span className="sec-label__num">۰۳</span>
            <span className="sec-label__rule" />
            <span>کلینیک ما</span>
          </div>

          <h2 id="clinic-title">
            تجربه‌ای متفاوت
            <br />
            از دندانپزشکی
          </h2>

          <p>
            با بهره‌گیری از جدیدترین فناوری‌ها، محیطی آرام و تیمی حرفه‌ای، در کنار شما هستیم.
          </p>

          <ul className="clinic__features" id="technology">
            {clinicFeatures.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <li key={feature.id} id={feature.id === 'team' ? 'team' : undefined}>
                  <span className="clinic__feature-ic">
                    <Icon size={17} />
                  </span>
                  <span className="clinic__feature-text">
                    <strong>{feature.title}</strong>
                    <em>{feature.text}</em>
                  </span>
                </li>
              );
            })}
          </ul>

          <button type="button" className="btn btn--cream" onClick={onTour}>
            مشاهده کلینیک
            <span className="btn__circle">
              <ArrowLeft size={14} />
            </span>
          </button>
        </div>

        <div className="clinic__stage">
          <img
            className="clinic__photo"
            src="/images/clinic.webp"
            alt="پذیرش کلینیک دندانپزشکی یو.مد با دیوار سرمه‌ای و نورپردازی گرم"
            loading="lazy"
          />

          <div className="clinic__aside">
            <span className="clinic__aside-rule" />
            فناوری مدرن،
            <br />
            مراقبت انسانی.
          </div>

          <div className="clinic__corner">
            <div className="clinic__circle">
              <img src="/images/circle-room.webp" alt="اتاق درمان کلینیک یو.مد" loading="lazy" />
            </div>
            <span className="clinic__tag">
              محیط مدرن و حرفه‌ای
              <ArrowLeft size={12} />
            </span>
          </div>
        </div>
      </div>

      <StatsBar onBook={onBook} />
    </section>
  );
}
