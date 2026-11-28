import { Link } from 'react-router-dom';
import WatchVisual from '../components/WatchVisual';

export default function Editorial() {
  return (
    <section className="shell mt-20 md:mt-28">
      <div className="grid overflow-hidden rounded-[28px] bg-choco-700 text-cream md:grid-cols-2 md:rounded-[34px]">
        <div className="order-2 flex flex-col justify-center p-8 sm:p-12 md:order-1 md:p-16">
          <p className="text-[10px] tracking-[0.34em] text-cream/45">فلسفه‌ی ولورا</p>
          <h2 className="mt-5 text-[28px] font-bold leading-[1.4] sm:text-[34px]">
            ساعت‌سازی، در مقیاسِ هنر
          </h2>
          <p className="mt-6 max-w-md text-[13px] leading-7 text-cream/60">
            هر ساعت ولورا پیش از رسیدن به ویترین، از دست سه ساعت‌ساز می‌گذرد؛ از تنظیم
            دقیق موتور تا پرداخت نهایی بدنه. ما به تعداد کم باور داریم: چند قطعه‌ی
            درست، به‌جای صدها قطعه‌ی معمولی.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-[11px] text-cream/45">
            <span>۳ ساعت‌ساز</span>
            <span className="h-3 w-px bg-cream/20" />
            <span>۱۴ مرحله کنترل کیفیت</span>
            <span className="h-3 w-px bg-cream/20" />
            <span>۲۴ ماه گارانتی</span>
          </div>
          <Link to="/about" className="btn-cream mt-9 w-fit">
            درباره‌ی ولورا
          </Link>
        </div>

        <div className="relative order-1 min-h-[320px] bg-[radial-gradient(circle_at_50%_38%,#4d3830,#1a110e_72%)] md:order-2 md:min-h-[440px]">
          <WatchVisual
            variant="rose"
            title="لونا رزگلد"
            className="absolute left-1/2 top-1/2 h-[112%] w-auto -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      </div>
    </section>
  );
}
