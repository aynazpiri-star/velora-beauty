import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FloralDivider from '../components/FloralDivider.jsx'
import { Emblem } from '../components/Logo.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ServiceBanner from '../components/ServiceBanner.jsx'
import { api } from '../lib/api.js'

function CardSkeleton() {
  return (
    <div className="flex flex-col border border-[var(--line)] bg-[#100a0d]">
      <div className="aspect-[3/4] animate-pulse bg-[#1a1015]" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-2/3 animate-pulse bg-[#1a1015]" />
        <div className="h-2 w-full animate-pulse bg-[#150d11]" />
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
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img
          src="/images/hero-peonies.jpg"
          alt="گل‌های پیونی صورتی در نور کم"
          className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_42%,rgba(11,7,9,0.9)_0%,rgba(11,7,9,0.6)_38%,rgba(11,7,9,0.92)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0B0709]/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0B0709] via-[#0B0709]/70 to-transparent" />

        <div className="shell relative z-10 flex min-h-[92vh] flex-col items-center justify-center pb-24 pt-32 text-center">
          <p className="eyebrow reveal">بوتیک گل — تهران</p>
          <h1 className="display-nastaliq reveal mt-4 text-[clamp(2.4rem,7vw,5rem)] text-ivory">
            تازگی، از باغ ما
          </h1>
          <p className="reveal mt-5 max-w-[620px] text-[13.5px] leading-[2.2] text-ivory/65 md:text-[15px]">
            دسته‌گل‌های خاص و ترکیب‌های فصلی، با دقت و عشق و با توجه به رنگ، فرم و حال‌وهوای هر لحظه چیده
            می‌شوند.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/catalog" className="btn">
              مشاهده کاتالوگ
            </Link>
            <Link to="/custom-order" className="btn btn-rose">
              سفارش اختصاصی
            </Link>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-3">
          <span className="text-[10.5px] text-ivory/35">کاوش در مجموعه</span>
          <span className="h-10 w-px bg-gradient-to-b from-rose/60 to-transparent" />
        </div>
      </section>

      <section id="collections" className="shell py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow">فصل پاییز و زمستان</p>
            <h2 className="title-naskh mt-3 text-[1.9rem] leading-[1.45] md:text-[2.75rem]">
              مجموعه گل‌های فصل
            </h2>
            <FloralDivider className="mt-6 text-rose/70" />
          </div>
          <div className="md:col-span-5 md:pb-1">
            <p className="text-[13px] leading-[2.1] text-ivory/55 md:text-[13.5px]">
              دسته‌گل‌ها و ترکیب‌هایی خاص از تازه‌ترین گل‌ها، با توجه به جزئیات و زیبایی هر فصل.
            </p>
            <Link to="/catalog" className="btn btn-ghost mt-7">
              مشاهده همه مجموعه‌ها
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => <CardSkeleton key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}

          {!loading && (
            <Link
              to="/catalog"
              className="group flex flex-col items-center justify-center border border-[var(--line)] bg-gradient-to-b from-[#170e13] to-[#0d080a] px-8 py-12 text-center transition-colors duration-500 hover:border-rose/40"
            >
              <Emblem className="h-10 w-10 text-rose/60 transition-colors duration-500 group-hover:text-rose" />
              <p className="title-naskh mt-6 text-xl text-ivory/90">همه مجموعه‌های فصل</p>
              <p className="mt-2 text-[11.5px] text-ivory/40">دیدن کامل کاتالوگ</p>
              <span className="mt-7 text-[11px] text-pink">مشاهده کاتالوگ ←</span>
            </Link>
          )}
        </div>
      </section>

      <section className="shell pb-6 md:pb-10">
        <div className="grid gap-5 md:grid-cols-2">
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
        </div>
      </section>
    </>
  )
}
