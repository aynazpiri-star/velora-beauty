import { useRef } from 'react'
import { treatments } from '../data/content'
import Reveal from './Reveal'
import { ArrowLeft, ArrowRight } from './Icons'

export default function Treatments({ onBook }) {
  const trackRef = useRef(null)

  const shift = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('[data-card]')
    const step = card ? card.getBoundingClientRect().width + 12 : track.clientWidth * 0.8
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section
      id="treatments"
      className="relative mt-3 overflow-hidden rounded-[26px] bg-cream px-5 py-12 sm:rounded-[32px] sm:px-8 lg:px-10 lg:py-16"
    >
      {/* soft architectural curves */}
      <div className="pointer-events-none absolute -bottom-56 -left-40 h-[520px] w-[520px] rounded-full bg-white/60" />
      <div className="pointer-events-none absolute -bottom-64 -left-24 h-[420px] w-[420px] rounded-full border border-ink/[0.05]" />
      <div className="pointer-events-none absolute -right-32 -top-40 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(198,168,124,0.14),transparent_65%)] blur-xl" />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="درمان‌های قبلی"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 text-ink/50 transition duration-300 hover:border-ink/30 hover:bg-white hover:text-ink"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label="درمان‌های بعدی"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 text-ink/50 transition duration-300 hover:border-ink/30 hover:bg-white hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>

          <div className="section-index">
            <span className="text-ink/70">۰۲</span>
            <span className="h-px w-8 bg-ink/15" />
            <span>درمان‌های ما</span>
          </div>
        </div>

        <div className="mt-9 grid gap-9 lg:mt-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.95fr)] lg:gap-12">
          <Reveal>
            <h2 className="text-[clamp(1.65rem,2.7vw,2.5rem)] font-extrabold leading-[1.6] text-ink">
              راهکارهایی برای هر نیاز شما.
            </h2>
            <p className="mt-4 max-w-[330px] text-[12.5px] leading-7 text-ink/50 sm:mt-5 sm:text-[13px]">
              از پیشگیری تا زیبایی، مسیری شخصی‌سازی‌شده برای سلامت و زیبایی
              دندان‌های شما.
            </p>
            <button
              type="button"
              onClick={() => onBook()}
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#E7DECD] py-1.5 ps-6 pe-1.5 text-[12.5px] font-semibold text-ink transition duration-300 hover:bg-[#DFD3BE]"
            >
              مشاهده همه درمان‌ها
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white transition duration-300 group-hover:-translate-x-0.5">
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
            </button>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div
              ref={trackRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto py-1"
            >
              {treatments.map((item) => (
                <article
                  key={item.id}
                  data-card
                  className="group w-[74vw] max-w-[268px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-white/80 bg-white/55 p-2 shadow-[0_26px_50px_-42px_rgba(10,22,34,0.55)] backdrop-blur-xl transition duration-500 hover:-translate-y-1.5 hover:border-white hover:bg-white/85 hover:shadow-card sm:w-[calc(50%-6px)] lg:w-[calc(25%-9px)]"
                >
                  <div className="relative overflow-hidden rounded-[18px] bg-cream-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[5/4] w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1622]/30 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                  </div>

                  <div className="px-2 pb-1.5 pt-4">
                    <h3 className="text-[14px] font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[10.5px] leading-5 text-ink/45">
                      {item.caption}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-5 text-ink/35">
                      {item.items.join(' · ')}
                    </p>

                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onBook(item.title)}
                        aria-label={`رزرو ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink/55 transition duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              <article
                data-card
                className="flex w-[74vw] max-w-[268px] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-white/10 bg-[linear-gradient(160deg,#123040,#0A1622)] p-5 text-white shadow-[0_26px_50px_-42px_rgba(10,22,34,0.7)] sm:w-[calc(50%-6px)] lg:w-[calc(25%-9px)]"
              >
                <div>
                  <p className="text-[8.5px] font-medium tracking-[0.34em] text-white/35">
                    YU.MED
                  </p>
                  <h3 className="mt-3 text-[14px] font-bold leading-7">
                    مطمئن نیستید
                    <br />
                    از کجا شروع کنید؟
                  </h3>
                  <p className="mt-2 text-[10.5px] leading-5 text-white/45">
                    در یک مشاورهٔ کوتاه، مسیر درمان شما مشخص می‌شود.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBook('مشاوره عمومی')}
                  className="mt-6 inline-flex items-center justify-between gap-2 rounded-full border border-white/20 py-1.5 ps-4 pe-1.5 text-[10.5px] font-medium text-white/80 transition duration-300 hover:border-white/45 hover:bg-white/10"
                >
                  رزرو مشاوره
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-ink">
                    <ArrowLeft className="h-3 w-3" />
                  </span>
                </button>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
