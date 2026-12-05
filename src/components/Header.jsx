import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { faNum } from '../lib/format.js'
import { BagIcon, ChevronDownIcon, CloseIcon, MenuIcon, SearchIcon } from './Icons.jsx'
import Logo from './Logo.jsx'

const navItems = [
  { to: '/catalog', label: 'کاتالوگ', chevron: true },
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
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrolled
            ? 'border-b border-[var(--line)] bg-[#0B0709]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell">
          <div className="grid h-[78px] grid-cols-[1fr_auto_1fr] items-center gap-3 md:h-[92px] md:gap-6">
            {/* icons sit at the right edge, logo at the left, as in the reference */}
            <div className="flex items-center justify-self-start gap-1.5 md:gap-3">
              <Link
                to="/cart"
                aria-label="سبد خرید"
                className="relative p-2 text-ivory/75 transition-colors hover:text-pink"
              >
                <BagIcon />
                <span className="absolute -top-0.5 end-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#cf8b95] px-1 text-[10px] leading-none text-[#150b0e]">
                  {faNum(count)}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="جست‌وجو"
                className="p-2 text-ivory/75 transition-colors hover:text-pink"
              >
                <SearchIcon />
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="منو"
                className="p-2 text-ivory/75 transition-colors hover:text-pink md:hidden"
              >
                <MenuIcon />
              </button>
            </div>

            <nav className="hidden items-center gap-10 md:flex lg:gap-14">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `whitespace-nowrap text-[13px] font-light transition-colors duration-300 ${
                      isActive ? 'text-pink' : 'text-ivory/80 hover:text-ivory'
                    }`
                  }
                >
                  <span className="inline-flex items-center gap-1.5">
                    {item.label}
                    {item.chevron && <ChevronDownIcon className="h-3 w-3 opacity-50" />}
                  </span>
                </NavLink>
              ))}
            </nav>

            <Logo className="justify-self-end" />
          </div>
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
          <div className="shell flex h-[78px] items-center justify-between">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="بستن منو"
              className="p-2 text-ivory/70"
            >
              <CloseIcon />
            </button>
            <span className="brand-word text-[15px] text-pink">Maison Peonia</span>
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
