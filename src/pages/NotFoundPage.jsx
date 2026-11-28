import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

export default function NotFoundPage() {
  return (
    <PageLayout>
      <section className="shell flex flex-col items-center justify-center py-28 text-center md:py-36">
        <p className="num text-[64px] font-black leading-none text-choco/15">۴۰۴</p>
        <h1 className="mt-4 text-[24px] font-bold sm:text-[30px]">این صفحه پیدا نشد</h1>
        <p className="mt-3 max-w-sm text-[13px] leading-7 text-choco/55">
          نشانی مورد نظر وجود ندارد یا جابه‌جا شده است.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-solid">
            بازگشت به خانه
          </Link>
          <Link to="/shop" className="btn-ghost">
            دیدن فروشگاه
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
