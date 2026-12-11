import { useEffect, useRef, useState } from 'react';
import JalaliDatePicker from './JalaliDatePicker';
import { Check, Close } from './icons';
import { jalaliFromIso, jalaliMonths, weekdayNameFromIso } from '../lib/jalali';
import { isValidIranMobile, normalizePhone, toPersianDigits } from '../lib/persian';

const TREATMENTS = ['زیبایی دندان', 'ایمپلنتولوژی', 'ارتودنسی', 'پیشگیری', 'مشاوره عمومی'];

const TIMES = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30'];

function formatDate(iso) {
  if (!iso) return '';
  const j = jalaliFromIso(iso);
  return `${weekdayNameFromIso(iso)} ${toPersianDigits(j.jd)} ${jalaliMonths[j.jm - 1]} ${toPersianDigits(
    j.jy
  )}`;
}

export default function BookingDialog({ open, initialTreatment, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    treatment: '',
    date: '',
    time: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');
  const nameRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setStatus('idle');
    setResult(null);
    setServerError('');
    setErrors({});
    if (initialTreatment) {
      setForm((f) => ({ ...f, treatment: initialTreatment }));
    }
    document.body.classList.add('is-locked');
    const timer = window.setTimeout(() => nameRef.current?.focus(), 260);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [open, initialTreatment, onClose]);

  const update = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    if (!isValidIranMobile(form.phone)) next.phone = 'شماره موبایل معتبر وارد کنید، مانند ۰۹۱۲۳۴۵۶۷۸۹.';
    if (!form.treatment) next.treatment = 'درمان مورد نظر را انتخاب کنید.';
    if (!form.date) next.date = 'روز مورد نظر را از تقویم انتخاب کنید.';
    if (!form.time) next.time = 'ساعت مورد نظر را انتخاب کنید.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: normalizePhone(form.phone),
          treatment: form.treatment,
          date: form.date,
          time: form.time,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.');
      }
      setResult({ ...data, date: form.date, time: form.time });
      setStatus('done');
      setForm((f) => ({ ...f, name: '', phone: '', date: '', time: '' }));
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.');
    }
  };

  return (
    <div
      className={`booking${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      aria-hidden={!open}
    >
      <button
        type="button"
        className="booking__scrim"
        aria-label="بستن فرم"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <div className="booking__card">
        <button
          type="button"
          className="booking__close"
          aria-label="بستن فرم رزرو"
          tabIndex={open ? 0 : -1}
          onClick={onClose}
        >
          <Close size={16} />
        </button>

        {status === 'done' && result ? (
          <div className="booking__success">
            <span className="booking__success-ic">
              <Check size={26} />
            </span>
            <h2 id="booking-title">درخواست شما ثبت شد</h2>
            <p className="booking__success-note">
              این درخواست هنوز نهایی نشده است؛ همکاران ما در ساعات کاری برای تأیید نهایی با شما
              تماس می‌گیرند.
            </p>
            <div className="booking__receipt">
              <div>
                <span>کد پیگیری</span>
                <strong>{result.code}</strong>
              </div>
              <div>
                <span>تاریخ</span>
                <strong>{formatDate(result.date)}</strong>
              </div>
              <div>
                <span>ساعت</span>
                <strong>{toPersianDigits(result.time)}</strong>
              </div>
            </div>
            <button type="button" className="btn btn--sand" onClick={onClose}>
              بستن
            </button>
          </div>
        ) : (
          <form className="booking__form" onSubmit={submit} noValidate>
            <header className="booking__head">
              <div className="sec-label sec-label--light">
                <span className="sec-label__num">۰۴</span>
                <span className="sec-label__rule" />
                <span>رزرو نوبت</span>
              </div>
              <h2 id="booking-title">رزرو وقت ملاقات</h2>
              <p>فرم زیر را تکمیل کنید؛ همکاران ما برای تأیید نهایی با شما تماس می‌گیرند.</p>
            </header>

            <div className="booking__row">
              <label className={`field${errors.name ? ' has-error' : ''}`}>
                <span>نام و نام خانوادگی</span>
                <input
                  ref={nameRef}
                  type="text"
                  name="name"
                  placeholder="مثلاً سارا احمدی"
                  value={form.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <em className="field__error">{errors.name}</em>}
              </label>

              <label className={`field${errors.phone ? ' has-error' : ''}`}>
                <span>شماره موبایل</span>
                <input
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  value={form.phone}
                  onChange={update('phone')}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <em className="field__error">{errors.phone}</em>}
              </label>
            </div>

            <label className={`field${errors.treatment ? ' has-error' : ''}`}>
              <span>درمان مورد نظر</span>
              <select
                name="treatment"
                value={form.treatment}
                onChange={update('treatment')}
                aria-invalid={Boolean(errors.treatment)}
              >
                <option value="">یک گزینه را انتخاب کنید</option>
                {TREATMENTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.treatment && <em className="field__error">{errors.treatment}</em>}
            </label>

            <div className={`field${errors.date ? ' has-error' : ''}`}>
              <span>تاریخ نوبت</span>
              <div className="booking__date">
                <JalaliDatePicker value={form.date} onChange={update('date')} />
                <p className="booking__picked">
                  {form.date ? formatDate(form.date) : 'روزی را از تقویم انتخاب کنید.'}
                </p>
              </div>
              {errors.date && <em className="field__error">{errors.date}</em>}
            </div>

            <div className={`field${errors.time ? ' has-error' : ''}`}>
              <span>ساعت نوبت</span>
              <div className="slots" role="group" aria-label="انتخاب ساعت">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`slot${form.time === t ? ' is-active' : ''}`}
                    aria-pressed={form.time === t}
                    onClick={() => update('time')(t)}
                  >
                    {toPersianDigits(t)}
                  </button>
                ))}
              </div>
              {errors.time && <em className="field__error">{errors.time}</em>}
            </div>

            {serverError && <p className="booking__server-error">{serverError}</p>}

            <button
              type="submit"
              className="btn booking__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'در حال ثبت…' : 'ثبت درخواست'}
            </button>

            <p className="booking__hint">
              ثبت درخواست به معنی تأیید نهایی نوبت نیست. تأیید از طریق تماس تلفنی انجام می‌شود.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
