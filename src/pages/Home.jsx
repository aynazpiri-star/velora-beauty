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
      {/* ——— Hero: dark canvas, floral photographs in the corners ——— */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#080506]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_42%,#150d10_0%,#0b0709_58%,#070506_100%)]" />

          {/* large peony cluster bleeding off the top corner */}
          <img
            src="/images/hero/flora-d.webp"
            alt=""
            className="hero-flora -left-[16%] -top-[18%] w-[82%] md:-left-[5%] md:-top-[14%] md:w-[40%]"
          />
          <img
            src="/images/hero/flora-e.webp"
            alt=""
            className="hero-flora -top-[16%] left-[20%] w-[52%] opacity-90 md:left-[26%] md:-top-[16%] md:w-[22%]"
          />

          {/* smaller complementary cluster, bottom corner */}
          <img
            src="/images/hero/flora-c.webp"
            alt=""
            className="hero-flora -bottom-[8%] -right-[10%] w-[60%] md:-right-[4%] md:-bottom-[7%] md:w-[30%]"
          />
          <img
            src="/images/hero/flora-f.webp"
            alt=""
            className="hero-flora -bottom-[4%] left-[6%] w-[42%] opacity-90 md:left-[23%] md:-bottom-[3%] md:w-[18%]"
          />

          {/* keeps the middle of the canvas dark and the copy legible */}
          <div className="absolute inset-0 bg-[radial-gradient(58%_52%_at_64%_50%,rgba(8,5,6,0.9)_0%,rgba(8,5,6,0.6)_58%,rgba(8,5,6,0)_100%)]" />
        </div>

        <div className="shell relative z-10 flex min-h-[100svh] items-center pt-24">
          <div className="max-w-[580px] pb-16 pt-28 md:pb-24">
            <h1 className="hero-title">تازگی، از باغ ما</h1>
            <p className="mt-3 max-w-[430px] text-[13px] leading-[2.15] text-ivory/60 md:text-[13.5px]">
              دسته‌گل‌های سفارشی و ترکیب‌های فصلی، با دقت به رنگ، فرم و حال‌وهوای هر لحظه چیده می‌شوند.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link to="/catalog" className="btn">
                مشاهده کاتالوگ
              </Link>
              <Link to="/custom-order" className="link-underline">
                سفارش اختصاصی
              </Link>
            </div>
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
