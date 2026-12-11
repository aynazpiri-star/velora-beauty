import { useEffect, useState } from 'react';
import { tourImages } from '../data/content';
import { toPersianDigits } from '../lib/persian';
import { ArrowLeft, ArrowRight, Close } from './icons';

export default function ClinicTour({ open, onClose }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('is-locked');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIndex((i) => (i + 1) % tourImages.length);
      if (e.key === 'ArrowRight')
        setIndex((i) => (i - 1 + tourImages.length) % tourImages.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const item = tourImages[index];

  return (
    <div
      className={`tour${open ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="تور کلینیک"
      aria-hidden={!open}
    >
      <button
        type="button"
        className="tour__scrim"
        aria-label="بستن تور"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <div className="tour__card">
        <div className="tour__bar">
          <span>تور کلینیک ما</span>
          <button
            type="button"
            className="tour__close"
            aria-label="بستن"
            tabIndex={open ? 0 : -1}
            onClick={onClose}
          >
            <Close size={16} />
          </button>
        </div>

        <div className="tour__stage">
          <img src={item.src} alt={item.alt} />
        </div>

        <div className="tour__foot">
          <button
            type="button"
            className="tour__nav"
            aria-label="تصویر قبلی"
            onClick={() => setIndex((i) => (i - 1 + tourImages.length) % tourImages.length)}
          >
            <ArrowRight size={16} />
          </button>
          <span className="tour__count">
            {toPersianDigits(String(index + 1).padStart(2, '0'))} /{' '}
            {toPersianDigits(String(tourImages.length).padStart(2, '0'))}
          </span>
          <button
            type="button"
            className="tour__nav"
            aria-label="تصویر بعدی"
            onClick={() => setIndex((i) => (i + 1) % tourImages.length)}
          >
            <ArrowLeft size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
