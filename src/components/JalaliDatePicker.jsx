import { useEffect, useMemo, useState } from 'react';
import {
  jalaliFromIso,
  jalaliMonthLength,
  jalaliMonths,
  jalaliWeekday,
  isoFromJalali,
  todayIso,
  weekDays,
} from '../lib/jalali';
import { toPersianDigits } from '../lib/persian';
import { ChevronLeft, ChevronRight } from './icons';

export default function JalaliDatePicker({ value, onChange }) {
  const today = todayIso();
  const todayJ = useMemo(() => jalaliFromIso(today), [today]);

  const [cursor, setCursor] = useState(() => {
    const base = value || today;
    const j = jalaliFromIso(base);
    return { jy: j.jy, jm: j.jm };
  });

  const length = jalaliMonthLength(cursor.jy, cursor.jm);
  const offset = jalaliWeekday(cursor.jy, cursor.jm, 1);

  const days = Array.from({ length }, (_, i) => i + 1);
  const blanks = Array.from({ length: offset }, (_, i) => i);

  const atCurrentMonth =
    cursor.jy < todayJ.jy || (cursor.jy === todayJ.jy && cursor.jm <= todayJ.jm);
  const atLastMonth = cursor.jy > todayJ.jy + 1;

  const move = (delta) => {
    setCursor((c) => {
      let jm = c.jm + delta;
      let jy = c.jy;
      if (jm < 1) {
        jm = 12;
        jy -= 1;
      }
      if (jm > 12) {
        jm = 1;
        jy += 1;
      }
      return { jy, jm };
    });
  };

  return (
    <div className="cal">
      <div className="cal__head">
        <button
          type="button"
          className="cal__nav"
          aria-label="ماه قبل"
          disabled={atCurrentMonth}
          onClick={() => move(-1)}
        >
          <ChevronRight size={15} />
        </button>
        <span className="cal__title">
          {jalaliMonths[cursor.jm - 1]} {toPersianDigits(cursor.jy)}
        </span>
        <button
          type="button"
          className="cal__nav"
          aria-label="ماه بعد"
          disabled={atLastMonth}
          onClick={() => move(1)}
        >
          <ChevronLeft size={15} />
        </button>
      </div>

      <div className="cal__weekdays" aria-hidden="true">
        {weekDays.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="cal__grid" role="grid">
        {blanks.map((b) => (
          <span key={`b${b}`} className="cal__blank" />
        ))}
        {days.map((day) => {
          const iso = isoFromJalali(cursor.jy, cursor.jm, day);
          const disabled = iso < today;
          const selected = value === iso;
          return (
            <button
              key={day}
              type="button"
              className={`cal__day${selected ? ' is-selected' : ''}`}
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${day} ${jalaliMonths[cursor.jm - 1]}`}
              onClick={() => onChange(iso)}
            >
              {toPersianDigits(day)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
