import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { faNum } from '../lib/format.js'
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from './Icons.jsx'
import Logo from './Logo.jsx'

const navItems = [
  { to: '/catalog', label: 'کاتالوگ' },
  { to: '/about', label: 'درباره ما' },
  { to: '/delivery', label: 'ارسال و تحویل' },
  { to: '/contact', label: 'تماس با ما' },
]

export default function Header() {
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [term, setTerm] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setSearchOpen(false)
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const locked = searchOpen || menuOpen
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [searchOpen, menuOpen])

  const submitSearch = (event) => {
    event.preventDefault()
    const query = term.trim()
    setSearchOpen(false)
    navigate(query ? `/catalog?q=${encodeURIComponent(query)}` : '/catalog')
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[var(--line)] bg-[#0B0709]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0B0709]/90 via-[#0B0709]/45 to-transparent'
        }`}
      >
        <div className="shell">
          <div className="relative flex h-[68px] items-center justify-between md:h-[80px]">
            <div className="flex items-center gap-2 text-[11px] text-ivory/35">
              <span className="hidden h-px w-6 bg-rose/40 md:block" />
              <span className="hidden md:inline">بوتیک گل، تهران</span>
            </div>

            <Logo className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

            <div className="flex items-center justify-end gap-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="جست‌وجو"
                className="p-2 text-ivory/70 transition-colors hover:text-pink"
              >
                <SearchIcon />
              </button>
              <Link
                to="/cart"
                aria-label="سبد خرید"
                className="relative p-2 text-ivory/70 transition-colors hover:text-pink"
              >
                <BagIcon />
                {count > 0 && (
                  <span className="absolute -top-0.5 end-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-rose px-1 text-[10px] leading-none text-[#150b0e]">
                    {faNum(count)}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="منو"
                className="p-2 text-ivory/70 transition-colors hover:text-pink md:hidden"
              >
                <MenuIcon />
              </button>
            </div>
          </div>

          <nav className="hidden items-center justify-center gap-10 border-t border-[var(--line-soft)] py-3 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[12.5px] transition-colors duration-300 ${
                    isActive ? 'text-pink' : 'text-ivory/65 hover:text-ivory'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0B0709]/95 backdrop-blur-sm">
          <div className="shell flex h-full flex-col">
            <div className="flex justify-start pt-6">
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="بستن جست‌وجو"
                className="p-2 text-ivory/60 transition-colors hover:text-ivory"
              >
                <CloseIcon />
              </button>
            </div>
            <form onSubmit={submitSearch} className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center pb-24">
              <p className="eyebrow mb-6">جست‌وجو در مجموعه</p>
              <div className="flex items-center gap-4 border-b border-[var(--line)] pb-4">
                <SearchIcon className="h-5 w-5 shrink-0 text-rose" />
                <input
                  autoFocus
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="نام دسته‌گل یا گل مورد نظر…"
                  className="w-full bg-transparent text-base text-ivory outline-none placeholder:text-ivory/25 md:text-lg"
                />
                <button type="submit" className="shrink-0 text-[12px] text-pink">
                  جست‌وجو
                </button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-ivory/40">
                <span>پیشنهاد:</span>
                {['پیونی', 'رز سفید', 'ترکیب فصلی', 'عروس'].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setTerm(suggestion)}
                    className="border border-[var(--line)] px-3 py-1 transition-colors hover:border-rose/60 hover:text-ivory/70"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#0B0709] md:hidden">
          <div className="shell flex h-[68px] items-center justify-between">
            <span className="brand-word text-[16px] text-pink">Maison Peonia</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="بستن منو"
              className="p-2 text-ivory/70"
            >
              <CloseIcon />
            </button>
          </div>
          <nav className="shell flex flex-1 flex-col justify-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="title-naskh border-b border-[var(--line-soft)] py-5 text-2xl text-ivory/85"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/custom-order" className="title-naskh border-b border-[var(--line-soft)] py-5 text-2xl text-ivory/85">
              سفارش اختصاصی
            </Link>
            <Link to="/cart" className="title-naskh py-5 text-2xl text-pink">
              سبد خرید {count > 0 && <span className="text-sm text-ivory/40">({faNum(count)})</span>}
            </Link>
          </nav>
          <div className="shell pb-10 text-[12px] text-ivory/40">تهران، خیابان فرشته، پلاک ۱۷</div>
        </div>
      )}
    </>
  )
}
