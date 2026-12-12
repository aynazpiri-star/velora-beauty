export function scrollToSection(href) {
  if (!href || !href.startsWith('#')) return
  const el = document.querySelector(href)
  if (!el) return
  const header = 76
  const top = el.getBoundingClientRect().top + window.scrollY - header + 2
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
}

export const toEnglishDigits = (value) =>
  String(value ?? '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

export const toPersianDigits = (value) =>
  String(value ?? '').replace(/\d/g, (d) => faDigits[Number(d)])

export const formatPersianNumber = (value) =>
  toPersianDigits(Number(value).toLocaleString('en-US'))

export const formatPersianDate = (iso) => {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('fa-IR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date)
}
