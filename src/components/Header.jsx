import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { faDigits } from '../lib/format'
import { Bag, Menu, Close } from './icons'
import Drips from './Drips'

const MAIN_LINKS = [
  { href: '#shop', label: 'فروشگاه' },
  { href: '#philosophy', label: 'درباره ما' },
  { href: '#inspiration', label: 'الهام‌بخش' },
  { href: '#leave-in', label: 'محصولات بدون نیاز به آبکشی' },
]

const ALL_LINKS = [...MAIN_LINKS, { href: '#contact', label: 'تماس با ما' }]

export default function Header({ onCartOpen }) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [menuOpen])

  return (
    <>
      <header className="hdr">
        <div className="hdr__bar">
          <nav className="hdr__nav hdr__nav--start" aria-label="ناوبری اصلی">
            {MAIN_LINKS.map((l) => (
              <a key={l.href} className="hdr__link" href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <button
            className="hdr__burger"
            aria-label="باز کردن منو"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>

          <a
            className="hdr__logo"
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            lumiel
          </a>

          <div className="hdr__nav hdr__nav--end">
            <a className="hdr__link" href="#contact">
              تماس با ما
            </a>
            <button className="hdr__cart" onClick={onCartOpen} aria-label="سبد خرید">
              <Bag />
              <span className="hdr__count">{faDigits(count)}</span>
            </button>
          </div>
        </div>
        <Drips />
      </header>

      <div className={`mnav ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mnav__top">
          <span className="mnav__logo">lumiel</span>
          <button className="mnav__close" aria-label="بستن منو" onClick={() => setMenuOpen(false)}>
            <Close />
          </button>
        </div>
        {ALL_LINKS.map((l) => (
          <a key={l.href} className="mnav__link" href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
        <button
          className="btn btn--wine"
          style={{ marginTop: 22, justifyContent: 'center' }}
          onClick={() => {
            setMenuOpen(false)
            onCartOpen()
          }}
        >
          <Bag /> سبد خرید ({faDigits(count)})
        </button>
      </div>
    </>
  )
}
