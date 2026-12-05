import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { SearchIcon } from '../components/Icons.jsx'
import { api } from '../lib/api.js'
import { faNum } from '../lib/format.js'

const sortOptions = [
  { value: 'featured', label: 'پیشنهاد ما' },
  { value: 'newest', label: 'جدیدترین' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
]

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'featured'
  const query = searchParams.get('q') || ''

  const [term, setTerm] = useState(query)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setTerm(query)
  }, [query])

  useEffect(() => {
    api
      .categories()
      .then((data) => setCategories(data.categories || []))
      .catch(() => setCategories([]))
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    api
      .products({ category, sort, q: query })
      .then((data) => {
        if (active) setProducts(data.products || [])
      })
      .catch((err) => {
        if (active) {
          setError(err.message)
          setProducts([])
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [category, sort, query])

  const update = (patch) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(patch).forEach(([key, value]) => {
      const isDefault = !value || value === 'all' || (key === 'sort' && value === 'featured')
      if (isDefault) next.delete(key)
      else next.set(key, value)
    })
    setSearchParams(next, { replace: true })
  }

  const submitSearch = (event) => {
    event.preventDefault()
    update({ q: term.trim() })
  }

  return (
    <>
      <PageHeader
        eyebrow="کاتالوگ"
        title="همه دسته‌گل‌ها"
        description="مجموعه‌ای از دسته‌گل‌های خاص و ترکیب‌های فصلی؛ هر کدام با گل‌های تازه روز و بسته‌بندی دست‌ساز."
      >
        <div className="mt-9 flex flex-col gap-5 border-t border-[var(--line-soft)] pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => update({ category: 'all' })}
              className={`border px-4 py-2 text-[12px] transition-colors ${
                category === 'all'
                  ? 'border-rose/60 bg-rose/10 text-pink'
                  : 'border-[var(--line)] text-ivory/55 hover:text-ivory'
              }`}
            >
              همه
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => update({ category: item.id })}
                className={`border px-4 py-2 text-[12px] transition-colors ${
                  category === item.id
                    ? 'border-rose/60 bg-rose/10 text-pink'
                    : 'border-[var(--line)] text-ivory/55 hover:text-ivory'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <form onSubmit={submitSearch} className="relative">
              <SearchIcon className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/30" />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="جست‌وجو در کاتالوگ…"
                aria-label="جست‌وجو در کاتالوگ"
                className="field w-full pe-10 sm:w-60"
              />
            </form>
            <select
              value={sort}
              onChange={(event) => update({ sort: event.target.value })}
              aria-label="مرتب‌سازی"
              className="field sm:w-44"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </PageHeader>

      <section className="shell py-12 md:py-16">
        <div className="mb-7 flex items-center justify-between text-[11.5px] text-ivory/40">
          <span>{loading ? 'در حال بارگذاری…' : `${faNum(products.length)} دسته‌گل`}</span>
          {query && <span>نتایج برای «{query}»</span>}
        </div>

        {error && <p className="border border-[var(--line)] px-5 py-4 text-[13px] text-rose">{error}</p>}

        {!error && !loading && products.length === 0 && (
          <div className="border border-[var(--line)] px-6 py-16 text-center">
            <p className="title-naskh text-xl text-ivory/85">دسته‌گلی با این مشخصات پیدا نشد</p>
            <p className="mt-3 text-[12.5px] text-ivory/45">
              جست‌وجو را تغییر دهید یا همه مجموعه‌های فصل را ببینید.
            </p>
            <button
              type="button"
              onClick={() => {
                setTerm('')
                update({ q: '', category: 'all' })
              }}
              className="btn btn-ghost mt-6"
            >
              نمایش همه دسته‌گل‌ها
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="border border-[var(--line)] bg-[#100a0d]">
                  <div className="aspect-[3/4] animate-pulse bg-[#1a1015]" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-2/3 animate-pulse bg-[#1a1015]" />
                    <div className="h-2 w-1/2 animate-pulse bg-[#150d11]" />
                  </div>
                </div>
              ))
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  )
}
