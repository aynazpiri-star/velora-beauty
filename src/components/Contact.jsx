import { contact } from '../data/content'
import Logo from './Logo'
import Reveal from './Reveal'
import { ArrowLeft, Clock, Instagram, Mail, Phone, Pin, Whatsapp } from './Icons'

const mapHref = `https://maps.google.com/?q=${encodeURIComponent(contact.address)}`

export default function Contact({ onBook }) {
  const items = [
    {
      icon: Phone,
      label: 'تلفن کلینیک',
      value: contact.phoneLabel,
      href: contact.phoneHref,
    },
    {
      icon: Whatsapp,
      label: 'واتس‌اپ',
      value: 'گفت‌وگو با پذیرش',
      href: contact.whatsappHref,
    },
    {
      icon: Mail,
      label: 'ایمیل',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Pin,
      label: 'آدرس',
      value: contact.address,
      href: mapHref,
    },
    {
      icon: Clock,
      label: 'ساعات کاری',
      value: contact.hours,
      href: null,
    },
  ]

  return (
    <section
      id="contact"
      className="relative mt-3 overflow-hidden rounded-[26px] bg-[#08131d] px-5 py-12 sm:rounded-[32px] sm:px-8 lg:px-10 lg:py-16"
    >
      <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(198,168,124,0.14),transparent_65%)] blur-2xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full border border-white/[0.06]" />

      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <Reveal>
          <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-white/45">
            <span className="text-white/70">۰۵</span>
            <span className="h-px w-8 bg-white/20" />
            <span>تماس با ما</span>
          </div>

          <h2 className="mt-6 max-w-[420px] text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold leading-[1.6] text-white">
            برای یک لبخند سالم،
            <br />
            اولین قدم را بردارید.
          </h2>

          <p className="mt-4 max-w-[330px] text-[12px] leading-7 text-white/50">
            پذیرش کلینیک YU.MED هر روز آمادهٔ پاسخ‌گویی و هماهنگی نوبت شماست.
          </p>

          <button type="button" onClick={onBook} className="btn-primary group mt-8">
            رزرو وقت ملاقات
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </button>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام YU.MED"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="واتس‌اپ YU.MED"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <Whatsapp className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid gap-2.5">
            {items.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/60">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9.5px] tracking-[0.22em] text-white/35">
                      {label}
                    </span>
                    <span className="mt-1 block text-[12px] leading-6 text-white/80">
                      {value}
                    </span>
                  </span>
                </>
              )

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 transition duration-300 hover:border-white/25 hover:bg-white/[0.08]"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  {content}
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>

      <div className="relative mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
        <Logo />
        <p className="text-[10px] text-white/30">
          © ۱۴۰۴ کلینیک دندانپزشکی YU.MED — تمامی حقوق محفوظ است.
        </p>
      </div>
    </section>
  )
}
