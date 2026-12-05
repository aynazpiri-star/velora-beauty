import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="shell page-top flex min-h-[55vh] flex-col items-center justify-center pb-24 text-center">
      <p className="display-nastaliq text-4xl text-ivory/85">این صفحه پیدا نشد</p>
      <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-ivory/45">
        شاید نشانی را اشتباه وارد کرده‌اید یا این صفحه از مجموعه خارج شده است.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-ghost">
          بازگشت به خانه
        </Link>
        <Link to="/catalog" className="btn btn-solid">
          مشاهده کاتالوگ
        </Link>
      </div>
    </div>
  )
}
