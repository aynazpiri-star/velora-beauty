import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import { MinusIcon, PlusIcon } from '../components/Icons.jsx'
import { useCart } from '../context/CartContext.jsx'
import { api } from '../lib/api.js'
import { faNum, toman } from '../lib/format.js'

export default function ProductPage() {
  const { slug } = useParams()
  const { addItem } = useCart()

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [status, setStatus] = useState('loading')
  const [activeImage, setActiveImage] = useState(0)
  const [sizeId, setSizeId] = useState('classic')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let active = true
    setStatus('loading')
    setActiveImage(0)
    setSizeId('classic')
    setQty(1)
    setAdded(false)

    api
      .product(slug)
      .then((data) => {
        if (!active) return null
        setProduct(data.product)
        setStatus('ready')
        return api.products({ category: data.product.category })
      })
      .then((data) => {
        if (!active || !data) return
        setRelated((data.products || []).filter((item) => item.slug !== slug).slice(0, 4))
      })
      .catch(() => {
        if (active) setStatus('error')
      })

    return () => {
      active = false
    }
  }, [slug])

  if (status === 'loading') {
    return (
      <div className="shell page-top pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="aspect-[4/5] animate-pulse border border-[var(--line)] bg-[#150d11]" />
          <div className="space-y-4">
            <div className="h-3 w-24 animate-pulse bg-[#1a1015]" />
            <div className="h-8 w-2/3 animate-pulse bg-[#1a1015]" />
            <div className="h-3 w-1/2 animate-pulse bg-[#150d11]" />
            <div className="h-24 w-full animate-pulse bg-[#150d11]" />
          </div>
        </div>
      </div>
    )
  }

  if (status === 'error' || !product) {
    return (
      <div className="shell page-top flex min-h-[50vh] flex-col items-center justify-center pb-24 text-center">
        <p className="title-naskh text-2xl">این دسته‌گل پیدا نشد</p>
        <p className="mt-3 text-[12.5px] text-ivory/45">ممکن است از مجموعه خارج شده باشد.</p>
        <Link to="/catalog" className="btn btn-ghost mt-7">
          بازگشت به کاتالوگ
        </Link>
      </div>
    )
  }

  const size = product.sizes.find((item) => item.id === sizeId) || product.sizes[0]

  const handleAdd = () => {
    addItem(product, size, qty)
    setAdded(true)
  }

  return (
    <div className="shell page-top pb-20">
      <nav className="flex flex-wrap items-center gap-2 text-[11px] text-ivory/35" aria-label="مسیر صفحه">
        <Link to="/" className="transition-colors hover:text-pink">
          خانه
        </Link>
        <span>/</span>
        <Link to="/catalog" className="transition-colors hover:text-pink">
          کاتالوگ
        </Link>
        <span>/</span>
        <span className="text-ivory/60">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden border border-[var(--line)] bg-[#100a0d]">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <span className="absolute end-4 top-4 border border-[#4b1a29] bg-[#3a1220]/90 px-3 py-[3px] text-[10.5px] text-ivory/85">
                {product.badge}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`تصویر ${faNum(index + 1)}`}
                className={`aspect-square overflow-hidden border transition-all ${
                  index === activeImage
                    ? 'border-rose/70 opacity-100'
                    : 'border-[var(--line)] opacity-50 hover:opacity-90'
                }`}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">{product.categoryName}</p>
          <h1 className="title-naskh mt-3 text-[2rem] leading-[1.4] md:text-[2.5rem]">{product.name}</h1>
          <p className="mt-3 text-[12.5px] text-ivory/45">{product.ingredients}</p>

          <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="text-[21px] text-pink">{toman(size.price)}</span>
            <span className="pb-1 text-[11px] text-ivory/35">شامل بسته‌بندی و کارت پیام</span>
          </div>

          <p className="mt-6 text-[13.5px] leading-[2.2] text-ivory/60">{product.description}</p>

          <div className="mt-8">
            <p className="lbl">اندازه دسته‌گل</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSizeId(option.id)}
                  className={`flex flex-col items-center border px-5 py-2.5 text-[12px] transition-colors ${
                    option.id === size.id
                      ? 'border-rose/70 bg-rose/10 text-pink'
                      : 'border-[var(--line)] text-ivory/55 hover:text-ivory'
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="text-[10.5px] opacity-60">{toman(option.price)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-stretch gap-3">
            <div className="flex items-center border border-[var(--line)]">
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(value + 1, 20))}
                aria-label="افزایش تعداد"
                className="px-3 py-3 text-ivory/60 transition-colors hover:text-pink"
              >
                <PlusIcon />
              </button>
              <span className="w-10 text-center text-[13px]">{faNum(qty)}</span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(value - 1, 1))}
                aria-label="کاهش تعداد"
                className="px-3 py-3 text-ivory/60 transition-colors hover:text-pink"
              >
                <MinusIcon />
              </button>
            </div>
            <button type="button" onClick={handleAdd} className="btn btn-solid min-w-[190px] flex-1">
              افزودن به سبد خرید
            </button>
          </div>

          {added && (
            <p className="mt-3 text-[12px] text-pink">
              به سبد خرید افزوده شد.{' '}
              <Link to="/cart" className="underline underline-offset-4">
                مشاهده سبد خرید
              </Link>
            </p>
          )}

          <div className="mt-9 border-t border-[var(--line-soft)] pt-6">
            <p className="text-[12px] text-ivory/40">جزئیات گل‌ها</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[12.5px] text-ivory/65">
              {product.flowers.map((flower) => (
                <li key={flower} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-rose/70" />
                  {flower}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-1.5 text-[11.5px] leading-relaxed text-ivory/40">
            <p>ارسال در تهران در همان روز برای سفارش‌های ثبت‌شده تا ساعت ۱۴.</p>
            <p>تازگی گل‌ها تا ۷ روز تضمین می‌شود.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between border-b border-[var(--line-soft)] pb-5">
            <h2 className="title-naskh text-xl md:text-2xl">دسته‌گل‌های مرتبط</h2>
            <Link to="/catalog" className="link-quiet">
              مشاهده همه
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
