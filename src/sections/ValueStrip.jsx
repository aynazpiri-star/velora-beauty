const VALUES = [
  { title: 'ارسال بیمه‌شده', note: 'به سراسر ایران' },
  { title: 'گارانتی ۲۴ ماهه', note: 'خدمات رسمی' },
  { title: 'اصالت تضمین‌شده', note: 'همراه با شناسنامه' },
  { title: 'بازگشت ۷ روزه', note: 'بدون پرسش' },
];

export default function ValueStrip() {
  return (
    <section className="shell mt-10 md:mt-14">
      <div className="grid grid-cols-2 gap-y-6 rounded-[24px] border border-choco/10 px-6 py-7 sm:px-8 md:grid-cols-4">
        {VALUES.map((item, i) => (
          <div
            key={item.title}
            className={`px-2 text-center md:px-6 ${
              i > 0 ? 'md:border-r md:border-choco/10' : ''
            }`}
          >
            <p className="text-[13px] font-medium text-choco">{item.title}</p>
            <p className="mt-1.5 text-[11px] text-choco/45">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
