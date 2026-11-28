import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import WatchVisual from '../components/WatchVisual';

const STATS = [
  { value: '۱۴', label: 'سال تجربه' },
  { value: '۳', label: 'ساعت‌ساز' },
  { value: '۲۴', label: 'ماه گارانتی' },
  { value: '۷', label: 'روز بازگشت' },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="shell pt-12 md:pt-16">
        <p className="eyebrow">درباره‌ی ولورا</p>
        <h1 className="mt-4 max-w-3xl text-[30px] font-bold leading-[1.4] sm:text-[44px]">
          ما به ساعت‌هایی باور داریم که با گذشت زمان، بهتر به نظر می‌رسند.
        </h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-[13px] leading-8 text-choco/70 lg:col-span-7">
            <p>
              ولورا در سال ۱۳۹۰ با یک ویترین کوچک در تهران شروع شد؛ با این ایده‌ی ساده
              که خرید ساعت باید مثل انتخاب یک قطعه‌ی هنری باشد، نه یک خرید روزمره. ما
              به‌جای انبار کردن صدها مدل، هر فصل چند قطعه انتخاب می‌کنیم و تا زمانی که
              از کیفیت ساخت و اصالت آن مطمئن نشویم، آن را به ویترین نمی‌آوریم.
            </p>
            <p>
              هر ساعت پیش از رسیدن به دست شما از سه مرحله‌ی بازبینی می‌گذرد: کنترل
              اصالت موتور، تنظیم دقیق زمان و پرداخت نهایی بدنه. شناسنامه‌ی هر قطعه همراه
              آن ارسال می‌شود و گارانتی ۲۴ ماهه‌ی ولورا در تمام ایران معتبر است.
            </p>
            <p>
              طراحی سایت و انتخاب‌های ما هم از همین نگاه می‌آید: فضای خالی، رنگ‌های
              گرم و آرام، و تمرکز کامل روی خود ساعت. ترجیح می‌دهیم کمتر نشان دهیم تا
              بیشتر دیده شود.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] bg-choco-700">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#4d3830,#1a110e_70%)]" />
              <WatchVisual
                variant="gold"
                title="اوربیت کرونوگراف"
                className="relative mx-auto h-[380px] w-auto py-6"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 border-y border-choco/10 py-10 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="num text-[30px] font-bold leading-none">{stat.value}</p>
              <p className="mt-2 text-[11px] text-choco/50">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[28px] bg-cream p-8 sm:p-14">
          <p className="mx-auto max-w-2xl text-center text-[17px] font-medium leading-[2] text-choco/80 sm:text-[20px]">
            «ساعت خوب، ساعتی است که فراموش می‌کنید روی مچ شماست — تا وقتی کسی از
            زیبایی‌اش بپرسد.»
          </p>
          <p className="mt-6 text-center text-[11px] tracking-[0.24em] text-choco/40">
            مدیر خلاق ولورا
          </p>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <Link to="/shop" className="btn-solid">
            دیدن مجموعه
          </Link>
          <Link to="/contact" className="btn-ghost">
            تماس با ما
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
