import { team } from '../data/content'
import Reveal from './Reveal'
import { ArrowLeft } from './Icons'

export default function Team({ onBook }) {
  return (
    <section
      id="team"
      className="relative mt-3 overflow-hidden rounded-[26px] bg-cream px-5 py-12 sm:rounded-[32px] sm:px-8 lg:px-10 lg:py-14"
    >
      <div className="pointer-events-none absolute -right-24 -top-32 h-[320px] w-[320px] rounded-full bg-white/50" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
        <div className="lg:w-[28%]">
          <div className="section-index">
            <span className="text-ink/70">۰۴</span>
            <span className="h-px w-8 bg-ink/15" />
            <span>تیم ما</span>
          </div>
          <h2 className="mt-5 text-[clamp(1.35rem,2.1vw,1.85rem)] font-extrabold leading-[1.65] text-ink">
            متخصصانی که
            <br />
            در کنار شما هستند.
          </h2>
          <p className="mt-3 max-w-[260px] text-[11.5px] leading-6 text-ink/45">
            هر درمان با یک تیم هماهنگ و یک برنامهٔ شخصی آغاز می‌شود.
          </p>
        </div>

        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          {team.map((member, index) => (
            <Reveal key={member.name} delay={index * 100}>
              <div className="group flex items-center gap-3.5 rounded-[22px] border border-white/70 bg-white/55 p-3 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-white hover:bg-white/85 hover:shadow-card">
                <div className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full border border-white/80 bg-[radial-gradient(circle_at_30%_20%,#1A4150,#0A1622)] text-[12px] font-semibold tracking-wider text-cream-100 shadow-inner">
                  {member.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-bold text-ink">
                    {member.name}
                  </p>
                  <p className="mt-1 truncate text-[10px] text-ink/45">
                    {member.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBook()}
                  aria-label={`رزرو نوبت با ${member.name}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/12 text-ink/45 transition duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                >
                  <ArrowLeft className="h-3 w-3" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
