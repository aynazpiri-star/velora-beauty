import { useEffect, useState } from 'react'
import { heroSlides } from '../data/content'
import { scrollToSection } from '../lib/utils'
import { useParallax } from '../hooks/useMotion'
import { ArrowLeft, Play } from './Icons'

const slideLabels = ['۰۱', '۰۲', '۰۳']

export default function Hero({ onBook }) {
  const [slide, setSlide] = useState(0)
  const photoRef = useParallax(34)

  useEffect(() => {
    const timer = setInterval(
      () => setSlide((current) => (current + 1) % heroSlides.length),
      8000
    )
    return () => clearInterval(timer)
  }, [])

  const next = () => setSlide((current) => (current + 1) % heroSlides.length)

  return (
    <section
      id="home"
      className="relative -mt-[76px] overflow-hidden rounded-[26px] bg-[#08131d] sm:rounded-[32px]"
    >
      <div className="relative isolate flex min-h-[660px] flex-col overflow-hidden pb-8 pt-[76px] lg:min-h-[742px] lg:pb-0">
        {/* photography */}
        <div className="absolute inset-0 overflow-hidden lg:inset-[10px] lg:rounded-[24px] lg:border lg:border-white/10">
          {heroSlides.map((item, index) => (
            <div
              key={item.image}
              className={`absolute inset-0 flex justify-start overflow-hidden transition-opacity duration-[1400ms] ease-out lg:rounded-[24px] ${
                index === slide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                ref={index === 0 ? photoRef : undefined}
                src={item.image}
                alt={item.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="hero-photo h-full w-full origin-center scale-[1.08] object-cover object-[66%_32%] lg:w-[72%] lg:object-[70%_center]"
              />
            </div>
          ))}
        </div>

        {/* veils */}
        <div className="hero-veil absolute inset-0" />
        <div className="hero-veil-h absolute inset-0 hidden lg:block" />

        {/* ambient light */}
        <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(198,168,124,0.16),transparent_62%)] blur-2xl" />
        <div className="pointer-events-none absolute left-[34%] -top-40 h-[620px] w-[620px] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute left-[44%] -top-24 h-[420px] w-[420px] rounded-full border border-white/[0.05]" />

        {/* copy */}
        <div className="relative z-10 flex flex-1 items-end justify-end px-6 pb-2 pt-24 sm:px-10 lg:items-center lg:pb-16 lg:ps-16 lg:pe-10">
          <div className="w-full max-w-[560px]">
            <h1 className="text-shadow-soft text-[clamp(2.05rem,4.4vw,3.85rem)] font-extrabold leading-[1.45] tracking-tight text-white">
              فراتر از یک لبخند.
            </h1>
            <p className="mt-5 max-w-[400px] text-[13.5px] leading-8 text-white/60 sm:mt-6 sm:text-[14.5px]">
              ترکیبی از مراقبت، زیبایی و تکنولوژی برای سلامتی و لبخندی ماندگار.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 sm:mt-10">
              <a
                href="#clinic"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection('#clinic')
                }}
                className="border-b border-white/25 pb-1.5 text-[12.5px] font-medium text-white/70 transition duration-300 hover:border-white/70 hover:text-white"
              >
                مشاهده کلینیک
              </a>
              <button
                type="button"
                onClick={() => onBook()}
                className="btn-primary group"
              >
                رزرو وقت ملاقات
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </button>
            </div>

            <div className="mt-10 flex items-center gap-5 lg:mt-16">
              {heroSlides.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => setSlide(index)}
                  aria-label={`نمایش اسلاید ${slideLabels[index]}`}
                  aria-current={index === slide}
                  className="group flex items-center gap-2"
                >
                  <span
                    className={`text-[10px] tracking-[0.22em] transition-colors duration-500 ${
                      index === slide ? 'text-white' : 'text-white/30'
                    }`}
                  >
                    {slideLabels[index]}
                  </span>
                  <span
                    className={`h-px transition-all duration-500 ${
                      index === slide
                        ? 'w-9 bg-white/80'
                        : 'w-4 bg-white/20 group-hover:w-6 group-hover:bg-white/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* circular glass note */}
        <div className="pointer-events-none absolute right-[5%] top-[15%] hidden lg:block">
          <div className="glass relative flex h-[214px] w-[214px] flex-col items-center justify-center rounded-full px-8 text-center shadow-[0_40px_90px_-45px_rgba(0,0,0,0.75)] xl:h-[248px] xl:w-[248px]">
            <span className="pointer-events-none absolute inset-[7px] rounded-full border border-white/10" />
            <p className="text-[11.5px] leading-6 text-white/75 xl:text-[12.5px] xl:leading-7">
              یک رویکرد شخصی‌سازی‌شده
              <br />
              برای لبخند شما
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('#treatments')}
              aria-label="مشاهده درمان‌ها"
              className="pointer-events-auto mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80 transition duration-300 hover:bg-white/15 xl:h-10 xl:w-10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* video preview */}
        <a
          href="#clinic"
          onClick={(event) => {
            event.preventDefault()
            scrollToSection('#clinic')
          }}
          aria-label="مشاهده کلینیک ما"
          className="absolute bottom-8 right-5 z-20 hidden items-center gap-3 rounded-[20px] border border-white/20 bg-white/10 p-2 backdrop-blur-2xl transition duration-300 hover:border-white/35 hover:bg-white/15 md:flex lg:right-8"
        >
          <div className="flex items-center gap-3 ps-3">
            <p className="text-[11px] leading-5 text-white/70">
              مشاهده ویدیو
              <br />
              کلینیک ما
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink transition group-hover:scale-105">
              <Play className="h-3.5 w-3.5" />
            </span>
          </div>
          <span className="block h-[52px] w-[84px] overflow-hidden rounded-[14px]">
            <img
              src="/images/clinic-reception.webp"
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </span>
        </a>

        {/* circular carousel control */}
        <button
          type="button"
          onClick={next}
          aria-label="اسلاید بعدی"
          className="absolute right-5 top-[62%] z-20 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/80 backdrop-blur-md transition duration-300 hover:border-white/50 hover:bg-white/15 hover:text-white lg:flex"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}
