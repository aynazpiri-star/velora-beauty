import { useEffect, useState } from 'react'
import { nav, contact } from '../data/content'
import { scrollToSection } from '../lib/utils'
import { useScrolled } from '../hooks/useMotion'
import Logo from './Logo'
import { Close, Menu, Phone } from './Icons'

export default function Header({ onBook }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(30)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (event, href) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[76px] transition-colors duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#08131d]/90 backdrop-blur-2xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-9">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="group relative text-[12.5px] font-medium text-white/65 transition-colors duration-300 hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-2 right-0 h-px w-0 bg-white/60 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => onBook()}
              className="hidden items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[12px] font-medium text-white/90 transition duration-300 hover:border-white/50 hover:bg-white/10 sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              رزرو وقت ملاقات
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="باز کردن منو"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:border-white/45 hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[80] transition-opacity duration-500 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 bg-[#061019]/80 backdrop-blur-md"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-x-0 top-0 mx-2 mt-2 overflow-hidden rounded-[30px] border border-white/10 bg-[#0A1622] px-6 pb-8 pt-5 shadow-panel transition-transform duration-500 sm:mx-3 ${
            open ? 'translate-y-0' : '-translate-y-6'
          }`}
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10"
            >
              <Close className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <nav className="mt-8 grid gap-1">
            {nav.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="flex items-center justify-between border-b border-white/5 py-4 text-[15px] text-white/75 transition hover:text-white"
              >
                <span>{item.label}</span>
                <span className="text-[10px] tracking-[0.3em] text-white/25">
                  {['۰۱', '۰۲', '۰۳', '۰۴', '۰۵'][index]}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpen(false)
              onBook()
            }}
            className="mt-7 w-full rounded-full bg-white py-3.5 text-[13px] font-semibold text-ink transition hover:bg-cream-100"
          >
            رزرو وقت ملاقات
          </button>

          <a
            href={contact.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 text-[12px] text-white/50 transition hover:text-white/80"
          >
            <Phone className="h-4 w-4" />
            {contact.phoneLabel}
          </a>
        </div>
      </div>
    </>
  )
}
