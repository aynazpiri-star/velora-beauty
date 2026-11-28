const nf = new Intl.NumberFormat('fa-IR');

/** 24900000 -> «۲۴٬۹۰۰٬۰۰۰» */
export function faNum(value) {
  return nf.format(Number(value) || 0);
}

/** ۲۴٬۹۰۰٬۰۰۰ تومان */
export function toman(value) {
  return `${faNum(value)} تومان`;
}

export function faDigits(value) {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export const formatDate = (date = new Date()) =>
  new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
