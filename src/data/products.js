export const CATEGORIES = [
  { id: 'all', label: 'همه محصولات' },
  { id: 'shampoo', label: 'شامپو' },
  { id: 'care', label: 'مراقبت' },
  { id: 'styling', label: 'حالت‌دهنده مو' },
]

export const PRODUCTS = [
  {
    id: 'spray',
    name: 'اسپری محافظ مو',
    short: 'محافظت و لطافت',
    description:
      'محافظ حرارتی و ضد UV برای موهایی که هر روز سشوار و اتو می‌بینند. لایه‌ای نامرئی روی تارها می‌سازد و رطوبت را حفظ می‌کند.',
    price: 220000,
    category: 'styling',
    image: '/assets/p4.jpg',
    imageBg: '#fcf0f0',
    badge: 'پرفروش',
  },
  {
    id: 'conditioner',
    name: 'نرم‌کننده مو',
    short: 'حالت‌دهنده و براق‌کننده',
    description:
      'نرم‌کننده‌ی روزانه با رایحه‌ی ملایم عسل که موها را باز می‌کند، شانه‌پذیری را آسان می‌کند و براقی ماندگار می‌دهد.',
    price: 240000,
    category: 'styling',
    image: '/assets/p3.jpg',
    imageBg: '#fae6e8',
  },
  {
    id: 'mask',
    name: 'ماسک مو شیر عسل',
    short: 'نرم‌کننده و ترمیم‌کننده',
    description:
      'ماسک غلیظ شیر و عسل برای موهای آسیب‌دیده؛ در ده دقیقه تارهای خشک را ترمیم می‌کند و نرمی مخملی به جا می‌گذارد.',
    price: 320000,
    category: 'care',
    image: '/assets/p2.jpg',
    imageBg: '#fae6e8',
  },
  {
    id: 'serum',
    name: 'سرم تقویت‌کننده مو',
    short: 'مغذی و ضد ریزش',
    description:
      'سرم سبک لومیِل با عصاره عسل طبیعی به ریشه‌ی مو نفوذ می‌کند، ریزش را کاهش می‌دهد و به موها حجم و درخشش طبیعی می‌بخشد. روزانه چند قطره روی پوست سر ماساژ دهید.',
    price: 240000,
    category: 'care',
    image: '/assets/p1.jpg',
    imageBg: '#fae6e8',
    badge: 'جدید',
  },
  {
    id: 'shampoo',
    name: 'شامپو تقویت‌کننده مو',
    short: 'پاک‌سازی ملایم و درخشش',
    description:
      'شامپوی بدون سولفات با عصاره‌ی عسل و پروتئین گندم؛ پوست سر را ملایم پاک می‌کند و موها را سبک و درخشان رها می‌کند.',
    price: 290000,
    category: 'shampoo',
    image: '/assets/promobottle.jpg',
    imageBg: '#fdf0f2',
  },
  {
    id: 'oil',
    name: 'روغن درخشش مو',
    short: 'تجربه لطافت بی‌نظیر',
    description:
      'روغن سبک و بدون چربی برای انتهای مو؛ دو قطره کافی است تا درخشش شیشه‌ای و لطافت روزهای آرام را داشته باشید.',
    price: 229000,
    category: 'care',
    image: '/assets/ed2b.jpg',
    imageBg: '#721d32',
  },
  {
    id: 'volume',
    name: 'اسپری حجم‌دهنده مو',
    short: 'قدم اول برای موهای سالم',
    description:
      'اسپری ریشه‌ای که حجم طبیعی و شادابی می‌آورد؛ بدون چسبندگی، مناسب استفاده‌ی روزانه روی موی خشک.',
    price: 289000,
    category: 'styling',
    image: '/assets/ed3b.jpg',
    imageBg: '#c5a1de',
  },
]

export const FEATURED = {
  oil: PRODUCTS.find((product) => product.id === 'oil'),
  volume: PRODUCTS.find((product) => product.id === 'volume'),
  shampoo: PRODUCTS.find((product) => product.id === 'shampoo'),
}

export function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id)
}
