export const faDigits = (value) =>
  String(value).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])

export const money = (value) =>
  faDigits(Number(value).toLocaleString('en-US').replace(/,/g, '٬'))

export const toman = (value) => `${money(value)} تومان`
