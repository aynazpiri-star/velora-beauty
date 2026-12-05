import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { faNum } from '../lib/format.js'
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '../lib/cart.js'

const steps = [
  {
    title: 'انتخاب و ثبت سفارش',
    text: 'دسته‌گل مورد نظر را انتخاب کنید، اندازه و تعداد را مشخص کنید و اطلاعات تحویل را در فرم سفارش بنویسید.',
  },
  {
    title: 'آماده‌سازی با گل تازه',
    text: 'سفارش شما صبح همان روز با گل‌های تازه بسته می‌شود؛ در صورت نبود گلی در فصل، پیش از آماده‌سازی با شما هماهنگ می‌کنیم.',
  },
  {
    title: 'تحویل با بسته‌بندی مات',
    text: 'دسته‌گل در بسته‌بندی مات و همراه کارت پیام و راهنمای نگهداری به نشانی شما تحویل داده می‌شود.',
  },
]

const conditions = [
  'ثبت سفارش تا ساعت ۱۴ برای تحویل در همان روز امکان‌پذیر است؛ سفارش‌های بعد از این ساعت روز بعد ارسال می‌شوند.',
  'ارسال در تهران توسط پیک اختصاصی انجام می‌شود؛ برای شهرهای دیگر هماهنگی از طریق تماس تلفنی صورت می‌گیرد.',
  'در صورت نیاز به تغییر زمان تحویل، تا دو ساعت پیش از بازه انتخابی با ما تماس بگیرید.',
  'اگر گل‌ها در زمان تحویل شرایط مطلوب نداشته باشند، تا ۲۴ ساعت پس از دریافت، سفارش جایگزین می‌شود.',
  'برای مراسم و سفارش‌های حجمی، لطفاً حداقل سه روز پیش از تاریخ مراسم با ما هماهنگ کنید.',
]

export default function DeliveryPage() {
  return (
    <>
      <PageHeader
        eyebrow="ارسال و تحویل"
        title="سفارش شما، با وسواس به دستتان می‌رسد"
        description="از انتخاب ساقه‌ها تا لحظه تحویل، هر مرحله با دقت انجام می‌شود تا گل‌ها همان‌طور که باید برسند."
      />

      <section className="shell py-14 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="border border-[var(--line)] bg-[#100a0d] p-7">
              <span className="text-[11px] text-rose/70">{faNum(index + 1)}</span>
              <h2 className="title-naskh mt-3 text-lg text-ivory/90">{step.title}</h2>
              <p className="mt-3 text-[12.5px] leading-[2.1] text-ivory/50">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-16 md:pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h2 className="title-naskh text-[1.5rem] md:text-[1.8rem]">شرایط ارسال</h2>
            <ul className="mt-6 space-y-4">
              {conditions.map((condition) => (
                <li key={condition} className="flex gap-3 text-[12.5px] leading-[2.05] text-ivory/55">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose/70" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>

          <div className="card h-fit p-7">
            <h2 className="title-naskh text-lg text-ivory/90">در یک نگاه</h2>
            <dl className="mt-5 space-y-4 text-[12.5px]">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/40">هزینه ارسال</dt>
                <dd className="text-end text-ivory/80">
                  {faNum(SHIPPING_FEE / 1000)}٬۰۰۰ تومان
                  <span className="mt-1 block text-[10.5px] text-ivory/35">
                    رایگان برای سفارش‌های بالای {faNum(FREE_SHIPPING_FROM / 1000)}٬۰۰۰ تومان
                  </span>
                </dd>
              </div>
              <div className="hairline" />
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/40">زمان تحویل</dt>
                <dd className="text-end text-ivory/80">
                  همان روز برای سفارش‌های پیش از ساعت ۱۴
                </dd>
              </div>
              <div className="hairline" />
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/40">بازه‌های تحویل</dt>
                <dd className="text-end text-ivory/80">۹ تا ۱۲، ۱۲ تا ۱۶، ۱۶ تا ۲۰</dd>
              </div>
              <div className="hairline" />
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ivory/40">محدوده</dt>
                <dd className="text-end text-ivory/80">تهران و حومه؛ سایر شهرها با هماهنگی</dd>
              </div>
            </dl>
            <Link to="/contact" className="btn btn-ghost mt-7 w-full">
              پرسشی دارم
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
