import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { toFa } from '../lib/format'
import { CartIcon, CloseIcon, MenuIcon } from './Icons'
import './header.css'

const NAV_PRIMARY = [
  { href: '#products', label: 'محصولات بدون نیاز به آبکشی' },
  { href: '#contact', label: 'تماس با ما' },
]

const NAV_SECONDARY = [
  { href: '#story', label: 'درباره ما' },
  { href: '#moodboard', label: 'الهام‌بخش' },
  { href: '#products', label: 'فروشگاه' },
]

export default function Header({ onOpenCart }) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-bar">
        <div className="header-inner container">
          <div className="header-start">
            <button type="button" className="cart-pill" onClick={onOpenCart} aria-label="باز کردن سبد خرید">
              <CartIcon />
              <span className="cart-pill__count">{toFa(count)}</span>
            </button>
            <nav className="header-nav header-nav--primary" aria-label="منوی اصلی">
              {NAV_PRIMARY.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <a href="#top" className="brand header-brand" aria-label="لومیِل، بازگشت به ابتدای صفحه">
            lumiel
          </a>

          <div className="header-end">
            <nav className="header-nav header-nav--secondary" aria-label="منوی دسترسی">
              {NAV_SECONDARY.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
      <div className="header-drip" aria-hidden="true" />

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <button type="button" className="mobile-menu__backdrop" onClick={closeMenu} aria-label="بستن منو" />
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <span className="brand">lumiel</span>
              <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="بستن منو">
                <CloseIcon />
              </button>
            </div>
            <nav className="mobile-menu__nav">
              {[...NAV_SECONDARY, ...NAV_PRIMARY].map((item) => (
                <a key={item.label} href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="btn mobile-menu__cart"
              onClick={() => {
                closeMenu()
                onOpenCart()
              }}
            >
              <CartIcon />
              سبد خرید ({toFa(count)})
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
