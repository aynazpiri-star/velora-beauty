/* Jalali (Persian) calendar helpers — Gregorian <-> Jalali conversion. */

const div = (a, b) => ~~(a / b);

export function toJalali(gy, gm, gd) {
  const gDaysInMonth = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy = gy <= 1600 ? 0 : 979;
  const g = gy - (gy <= 1600 ? 621 : 1600);
  const gy2 = gm > 2 ? g + 1 : g;
  let days =
    365 * g +
    div(gy2 + 3, 4) -
    div(gy2 + 99, 100) +
    div(gy2 + 399, 400) -
    80 +
    gd +
    gDaysInMonth[gm - 1];

  jy += 33 * div(days, 12053);
  days %= 12053;
  jy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    jy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + div(days, 31) : 7 + div(days - 186, 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return { jy, jm, jd };
}

export function toGregorian(jy, jm, jd) {
  let gy = jy <= 979 ? 621 : 1600;
  const j = jy - (jy <= 979 ? 0 : 979);
  let days =
    365 * j +
    div(j, 33) * 8 +
    div((j % 33) + 3, 4) +
    78 +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);

  gy += 400 * div(days, 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * div(--days, 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    gy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const monthDays = [0, 31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  for (gm = 0; gm < 13 && gd > monthDays[gm]; gm++) gd -= monthDays[gm];
  return { gy, gm, gd };
}

export const jalaliMonths = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

export const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

export function jalaliMonthLength(jy, jm) {
  const start = toGregorian(jy, jm, 1);
  const nextJm = jm === 12 ? 1 : jm + 1;
  const nextJy = jm === 12 ? jy + 1 : jy;
  const next = toGregorian(nextJy, nextJm, 1);
  const a = Date.UTC(start.gy, start.gm - 1, start.gd);
  const b = Date.UTC(next.gy, next.gm - 1, next.gd);
  return Math.round((b - a) / 86400000);
}

/** 0 = Saturday ... 6 = Friday */
export function jalaliWeekday(jy, jm, jd) {
  const { gy, gm, gd } = toGregorian(jy, jm, jd);
  return (new Date(gy, gm - 1, gd).getDay() + 1) % 7;
}

export function isoFromParts(gy, gm, gd) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${gy}-${pad(gm)}-${pad(gd)}`;
}

export function partsFromIso(iso) {
  const [gy, gm, gd] = iso.split('-').map(Number);
  return { gy, gm, gd };
}

export function todayIso() {
  const d = new Date();
  return isoFromParts(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

export function isoFromJalali(jy, jm, jd) {
  const g = toGregorian(jy, jm, jd);
  return isoFromParts(g.gy, g.gm, g.gd);
}

export function jalaliFromIso(iso) {
  const { gy, gm, gd } = partsFromIso(iso);
  return toJalali(gy, gm, gd);
}

export function jalaliWeekdayFromIso(iso) {
  const { gy, gm, gd } = partsFromIso(iso);
  return (new Date(gy, gm - 1, gd).getDay() + 1) % 7;
}

export function weekdayNameFromIso(iso) {
  return ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'][
    jalaliWeekdayFromIso(iso)
  ];
}
