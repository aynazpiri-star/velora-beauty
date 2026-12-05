const numberFormat = new Intl.NumberFormat('fa-IR')

export const faNum = (value) => numberFormat.format(value)

export const toman = (value) => `${numberFormat.format(value)} تومان`

export const faDate = (value) =>
  new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(value))
