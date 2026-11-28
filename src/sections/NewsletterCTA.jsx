import { Link } from 'react-router-dom';

export default function NewsletterCTA() {
  return (
    <section className="shell mt-20 md:mt-28">
      <div className="rounded-[28px] bg-cream px-6 py-14 text-center sm:px-16 md:rounded-[34px]">
        <p className="eyebrow">مشاوره‌ی خصوصی</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-[26px] font-bold leading-[1.45] sm:text-[34px]">
          ساعت مناسب مچ شما را با هم پیدا کنیم
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[13px] leading-7 text-choco/55">
          اگر بین دو مدل مردد هستید یا برای هدیه‌ای خاص به دنبال انتخاب درست می‌گردید،
          مشاوران ولورا کنار شما هستند.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn-solid">
            دیدن مجموعه
          </Link>
          <Link to="/contact" className="btn-ghost">
            تماس با مشاور
          </Link>
        </div>
      </div>
    </section>
  );
}
