import { Link } from 'react-router-dom'
import FloralDivider from '../components/FloralDivider.jsx'
import PageHeader from '../components/PageHeader.jsx'

const values = [
  {
    title: 'گل‌های تازه روز',
    text: 'هر روز صبح ساقه‌ها را از بازار گل انتخاب می‌کنیم و تنها گل‌هایی را می‌پذیریم که فرم و شادابی‌شان مطمئن‌مان کند.',
  },
  {
    title: 'طراحی با جزئیات',
    text: 'رنگ، فرم و بافت؛ هر ترکیب پیش از تحویل بازبینی می‌شود تا همان‌طور که در ذهن تصور کرده‌ایم، دیده شود.',
  },
  {
    title: 'تحویل با وسواس',
    text: 'بسته‌بندی مات، کارت دست‌نویس و راهنمای نگهداری؛ سفارش شما همان‌طور می‌رسد که باید.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="درباره ما"
        title="Maison Peonia؛ خانه گل‌های خاص"
        description="بوتیکی کوچک در تهران که با وسواس، گل‌های فصل را به ترکیب‌هایی تبدیل می‌کند که حال‌وهوای یک لحظه را نگه می‌دارند."
      />

      <section className="shell py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden border border-[var(--line)]">
            <img
              src="/images/about-florist.jpg"
              alt="ترکیب گل‌های تیره در نور کم"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0709]/60 to-transparent" />
          </div>

          <div>
            <p className="eyebrow">فلسفه ما</p>
            <h2 className="title-naskh mt-3 text-[1.8rem] leading-[1.5] md:text-[2.3rem]">
              هر دسته‌گل، یک روایت کوچک
            </h2>
            <div className="mt-5 space-y-4 text-[13px] leading-[2.2] text-ivory/60">
              <p>
                Maison Peonia از یک میز کوچک و چند سبد گل شروع شد؛ از این باور که گل نباید فقط یک هدیه
                باشد، باید حال‌وهوای یک لحظه را بسازد. ما به جای ترکیب‌های تکراری، برای هر سفارش به رنگ،
                فصل و موقعیت فکر می‌کنیم.
              </p>
              <p>
                گل‌های ما از کشت‌کننده‌هایی انتخاب می‌شوند که با طبیعت هم‌قدم‌اند؛ پیونی‌های بهاری،
                رزهای باغی و شاخه‌هایی که تنها در چند هفته از سال پیدا می‌شوند. به همین دلیل مجموعه هر فصل
                کمی با فصل قبل تفاوت دارد.
              </p>
              <p>
                در استودیوی ما، هر دسته‌گل با دست بسته می‌شود و پیش از تحویل، یک بار دیگر با دقت نگاه
                می‌شود. این وسواس کوچک، تفاوت میان یک دسته‌گل خوب و یک دسته‌گل ماندگار است.
              </p>
            </div>
            <FloralDivider className="mt-8 text-rose/60" />
          </div>
        </div>
      </section>

      <section className="shell pb-16 md:pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="border border-[var(--line)] bg-[#100a0d] p-7">
              <h3 className="title-naskh text-lg text-ivory/90">{value.title}</h3>
              <p className="mt-3 text-[12.5px] leading-[2.1] text-ivory/50">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line-soft)] bg-[#0e080b]">
        <div className="shell flex flex-col items-center py-16 text-center md:py-20">
          <p className="display-nastaliq max-w-2xl text-[clamp(1.4rem,3.2vw,2.2rem)] leading-[2.2] text-ivory/85">
            گل، تنها هدیه‌ای است که هر روز دوباره شکوفا می‌شود.
          </p>
          <Link to="/catalog" className="btn btn-ghost mt-8">
            مشاهده مجموعه‌های فصل
          </Link>
        </div>
      </section>
    </>
  )
}
