import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FloralDivider from '../components/FloralDivider.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ServiceBanner from '../components/ServiceBanner.jsx'
import { api } from '../lib/api.js'

function CardSkeleton() {
  return (
    <div className="flex flex-col border border-[var(--line)] bg-[#100a0d]">
      <div className="aspect-[4/5] animate-pulse bg-[#1a1015]" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-2/3 animate-pulse bg-[#1a1015]" />
        <div className="h-2 w-1/2 animate-pulse bg-[#150d11]" />
      </div>
    </div>
  )
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api
      .products()
      .then((data) => {
        if (active) setProducts(data.products || [])
      })
      .catch(() => {
        if (active) setProducts([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      {/* ——— Hero: floral arrangement in the top-right and bottom-left corners ——— */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#090405]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_74%_16%,#1c1013_0%,#100a0c_52%,#090405_100%)]" />

          {/* peony arrangement filling the top-right corner */}
          <div
            className="hero-flora hero-flora--tr -right-[14%] -top-[2%] h-[44%] w-[88%] md:-right-[8%] md:top-[11%] md:h-[43%] md:w-[57%]"
            style={{ backgroundImage: 'url(/images/hero/flora-d.webp)' }}
          />

          {/* warm dried stems along the lower right edge */}
          <div
            className="hero-flora hero-flora--rm hidden md:block md:-right-[5%] md:bottom-[4%] md:h-[36%] md:w-[23%]"
            style={{ backgroundImage: 'url(/images/hero/flora-f.webp)' }}
          />

          {/* complementary cluster in the bottom-left corner */}
          <div
            className="hero-flora hero-flora--bl -bottom-[10%] -left-[18%] h-[32%] w-[64%] md:-bottom-[6%] md:-left-[6%] md:h-[42%] md:w-[30%]"
            style={{ backgroundImage: 'url(/images/hero/flora-c.webp)' }}
          />

          {/* keeps the middle of the canvas dark and the copy legible */}
          <div className="absolute inset-0 bg-[radial-gradient(50%_44%_at_50%_52%,rgba(9,4,5,0.92)_0%,rgba(9,4,5,0.55)_62%,rgba(9,4,5,0)_100%)]" />
        </div>

        <div className="shell relative z-10 flex min-h-[100svh] flex-col items-center justify-center pb-12 pt-[92px] text-center md:pb-16">
          <h1 className="hero-title">تازگی، از باغ ما</h1>
          <p className="hero-lede mt-6">
            دسته گلی خاص و ترکیب‌های فصلی، با دقت و عشق و با توجه به رنگ، فرم و حال‌وهوای هر لحظه چیده می‌شوند.
          </p>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
            <Link to="/catalog" className="btn btn-hero">
              مشاهده کاتالوگ
            </Link>
            <Link to="/custom-order" className="btn btn-hero">
              سفارش اختصاصی
            </Link>
          </div>
        </div>
      </section>

      {/* ——— Collection: intro column + product grid ——— */}
      <section id="collections" className="shell py-20 md:py-28">
        <div className="grid gap-9 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4 lg:col-span-3">
            <p className="eyebrow">مجموعه فصل</p>
            <h2 className="display-nastaliq mt-2 text-[1.6rem] leading-[1.95] text-ivory md:text-[2.1rem]">
              گل‌های تازه فصل
            </h2>
            <FloralDivider className="mt-5 text-rose/60" width="w-28" />
            <p className="mt-5 max-w-[280px] text-[12.5px] leading-[2.1] text-ivory/50">
              دسته‌گل‌ها و ترکیب‌هایی خاص از تازه‌ترین گل‌های فصل، با توجه به جزئیات و زیبایی هر روز.
            </p>
            <Link to="/catalog" className="link-underline mt-7">
              مشاهده همه مجموعه‌ها
            </Link>
          </div>

          <div className="md:col-span-8 lg:col-span-9">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
              {loading
                ? Array.from({ length: 3 }).map((_, index) => <CardSkeleton key={index} />)
                : products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ——— Two horizontal promotional banners ——— */}
      <section className="shell space-y-4 pb-6 md:space-y-5 md:pb-10">
        <ServiceBanner
          image="/images/service-wedding.jpg"
          alt="میز عروسی با گل و شمع"
          eyebrow="خدمات ویژه"
          title="گل‌آرایی مراسم عروسی"
          text="طراحی و اجرای گل‌آرایی‌های ظریف و خاص برای زیباترین لحظات زندگی شما."
          to="/contact"
          cta="مشاهده خدمات"
        />
        <ServiceBanner
          image="/images/service-custom.jpg"
          alt="ترکیب گل‌های صورتی و زرشکی"
          eyebrow="سفارش اختصاصی"
          title="سفارش اختصاصی گل"
          text="از سلیقه و ایده خود برای ما بگویید؛ ما یک دسته‌گل منحصربه‌فرد برای شما خلق می‌کنیم."
          to="/custom-order"
          cta="ثبت درخواست"
        />
      </section>
    </>
  )
}
