import { clinicFeatures, stats } from '../data/content'
import { formatPersianNumber } from '../lib/utils'
import { useCountUp, useInView, useParallax } from '../hooks/useMotion'
import Reveal from './Reveal'
import {
  ArrowLeft,
  Calm,
  Heart,
  Seal,
  Smile,
  Team,
  Tech,
} from './Icons'

const featureIcons = { tech: Tech, team: Team, calm: Calm }
const statIcons = { smile: Smile, seal: Seal, heart: Heart }

function StatItem({ stat, index }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const value = useCountUp(stat.value, inView)
  const Icon = statIcons[stat.icon]

  return (
    <div
      ref={ref}
      className={`flex flex-1 items-center gap-3 ${
        index > 0 ? 'border-s border-white/10 ps-4 sm:ps-6' : ''
      }`}
    >
      <span className="text-white/40">
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
      <div>
        <p className="text-[17px] font-bold leading-none text-white sm:text-[19px]">
          {stat.prefix}
          {formatPersianNumber(value)}
          {stat.suffix}
        </p>
        <p className="mt-2 text-[10px] leading-4 text-white/45 sm:text-[10.5px]">
          {stat.label}
        </p>
      </div>
    </div>
  )
}

export default function Clinic({ onBook, onViewClinic }) {
  const photoRef = useParallax(26)

  return (
    <section
      id="clinic"
      className="relative mt-3 overflow-hidden rounded-[26px] bg-[#08131d] sm:rounded-[32px]"
    >
      {/* photography */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={photoRef}
          src="/images/clinic-reception.webp"
          alt="فضای داخلی کلینیک YU.MED"
          loading="lazy"
          className="clinic-photo h-full w-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#08131d_0%,rgba(8,19,29,0.92)_20%,rgba(8,19,29,0.45)_38%,rgba(8,19,29,0.05)_58%,rgba(8,19,29,0)_70%)] lg:bg-[linear-gradient(to_right,#08131d_0%,rgba(8,19,29,0.9)_22%,rgba(8,19,29,0.42)_40%,rgba(8,19,29,0)_64%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,19,29,0.42)_0%,rgba(8,19,29,0.05)_38%,rgba(8,19,29,0.6)_100%)]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row">
        {/* copy panel — left */}
        <div className="order-1 px-5 pb-9 pt-12 sm:px-8 lg:order-3 lg:w-[35%] lg:px-10 lg:pb-10 lg:pt-16">
          <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-white/45">
            <span className="text-white/70">۰۳</span>
            <span className="h-px w-8 bg-white/20" />
            <span>کلینیک ما</span>
          </div>

          <h2 className="mt-6 text-[clamp(1.65rem,2.9vw,2.5rem)] font-extrabold leading-[1.55] text-white">
            تجربه‌ای متفاوت
            <br />
            از دندانپزشکی
          </h2>

          <p className="mt-4 max-w-[350px] text-[12.5px] leading-7 text-white/55">
            با بهره‌گیری از جدیدترین فناوری‌ها، محیطی آرام و تیمی حرفه‌ای، در کنار
            شما هستیم.
          </p>

          <ul id="technology" className="mt-8 grid gap-4 sm:gap-5">
            {clinicFeatures.map((feature, index) => {
              const Icon = featureIcons[feature.icon]
              return (
                <Reveal as="li" key={feature.title} delay={index * 90}>
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/70">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-white/90">
                        {feature.title}
                      </p>
                      <p className="mt-1 text-[10.5px] leading-5 text-white/40">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={onViewClinic}
            className="btn-primary group mt-9"
          >
            مشاهده کلینیک ما
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </button>
        </div>

        {/* photograph breathing space */}
        <div className="hidden lg:order-2 lg:block lg:flex-1" />

        {/* cream panel — right */}
        <div className="order-2 px-5 pb-4 sm:px-8 lg:order-1 lg:w-[21%] lg:shrink-0 lg:px-0 lg:py-6">
          <div className="relative flex h-full flex-col justify-between overflow-visible rounded-[24px] bg-cream-50 p-5 lg:rounded-[26px] lg:rounded-s-none lg:p-6">
            <div>
              <p className="text-[9px] font-medium tracking-[0.34em] text-ink/35">
                CLINIC
              </p>
              <h3 className="mt-3 text-[15px] font-bold leading-8 text-ink">
                فناوری مدرن،
                <br />
                مراقبت انسانی.
              </h3>
              <p className="mt-3 text-[10.5px] leading-6 text-ink/45">
                نور، فضا و جزئیات، همه در خدمت آرامش شما طراحی شده‌اند.
              </p>
              <div className="mt-5 h-px w-10 bg-ink/10" />
            </div>

            <div className="relative mt-8 h-[150px] lg:mt-10">
              <div className="absolute -end-3 bottom-0 h-[150px] w-[150px] overflow-hidden rounded-full border-[5px] border-cream-50 shadow-[0_30px_60px_-30px_rgba(8,19,29,0.55)] lg:-end-8 lg:h-[164px] lg:w-[164px]">
                <img
                  src="/images/clinic-room.webp"
                  alt="اتاق درمان کلینیک YU.MED"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08131d]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 backdrop-blur-md">
                  <span className="text-[8.5px] leading-3 text-white/90">
                    محیط مدرن
                    <br />و حرفه‌ای
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-ink">
                    <ArrowLeft className="h-2.5 w-2.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* statistics + booking */}
      <div className="relative z-10 px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="rounded-[22px] border border-white/12 bg-white/[0.07] p-2.5 backdrop-blur-2xl sm:p-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
            <div className="flex items-center justify-between gap-4 rounded-[16px] bg-white px-4 py-3.5 shadow-[0_20px_40px_-30px_rgba(0,0,0,0.6)] lg:w-[31%] lg:px-5 lg:py-4">
              <div>
                <p className="text-[12.5px] font-bold leading-6 text-ink">
                  برای نوبت ویزیت خود آماده‌اید؟
                </p>
                <p className="mt-1 text-[10px] leading-5 text-ink/45">
                  همین حالا وقت خود را رزرو کنید و اولین قدم را برای لبخندی
                  سالم‌تر بردارید.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBook()}
                aria-label="رزرو وقت ملاقات"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition duration-300 hover:-translate-x-0.5 hover:bg-navy-700"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-between gap-2 px-2 py-2 sm:px-4 lg:px-5">
              {stats.map((stat, index) => (
                <StatItem key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
