import { useState } from 'react';
import PageLayout from '../components/PageLayout';

const INFO = [
  { title: 'نشانی بوتیک', lines: ['تهران، خیابان ولیعصر', 'پاساژ آرام، طبقه‌ی همکف، واحد ۱۲'] },
  { title: 'ساعات پاسخگویی', lines: ['شنبه تا پنجشنبه', '۱۰:۰۰ تا ۲۰:۰۰'] },
  { title: 'تماس', lines: ['۰۲۱ - ۹۱۰۰ ۲۲۰۰', 'hello@velora.store'] },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setSent(false);
  };

  return (
    <PageLayout>
      <section className="shell pt-12 md:pt-16">
        <p className="eyebrow">تماس</p>
        <h1 className="mt-4 max-w-2xl text-[30px] font-bold leading-[1.4] sm:text-[42px]">
          سؤالی دارید؟ ما اینجاییم.
        </h1>
        <p className="mt-5 max-w-xl text-[13px] leading-7 text-choco/60">
          برای مشاوره‌ی خرید، پیگیری سفارش یا خدمات پس از فروش پیام بگذارید؛ در ساعات
          کاری پاسخ می‌دهیم.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <form onSubmit={submit} className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[11px] text-choco/45">نام</span>
                <input
                  className="field"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="نام شما"
                  required
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[11px] text-choco/45">ایمیل</span>
                <input
                  className="field"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="name@example.com"
                  dir="ltr"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-[11px] text-choco/45">پیام</span>
              <textarea
                className="field min-h-[150px] resize-none"
                value={form.message}
                onChange={update('message')}
                placeholder="چطور می‌توانیم کمک کنیم؟"
                required
              />
            </label>

            <div className="mt-6 flex items-center gap-4">
              <button type="submit" className="btn-solid">
                ارسال پیام
              </button>
              <span className="h-4 text-[11px] text-choco/55">
                {sent ? 'پیام شما ثبت شد؛ به‌زودی پاسخ می‌دهیم.' : ''}
              </span>
            </div>
          </form>

          <div className="lg:col-span-5">
            <div className="grid gap-8 rounded-[26px] bg-cream p-8">
              {INFO.map((block) => (
                <div key={block.title}>
                  <p className="text-[11px] tracking-[0.22em] text-choco/40">{block.title}</p>
                  {block.lines.map((line) => (
                    <p key={line} className="mt-2 text-[13px] text-choco/75" dir="auto">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
