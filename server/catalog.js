export const categories = [
  { id: 'bridal', name: 'دسته‌گل عروس' },
  { id: 'seasonal', name: 'ترکیب فصلی' },
  { id: 'signature', name: 'امضای خانه' },
  { id: 'vase', name: 'گلدان و ترکیب' },
]

export const sizes = [
  { id: 'classic', label: 'کلاسیک', extra: 0 },
  { id: 'grand', label: 'بزرگ', extra: 90000 },
  { id: 'luxe', label: 'لوکس', extra: 180000 },
]

export const products = [
  {
    id: 'mp-01',
    slug: 'shokoufe-nokhost',
    name: 'شکوفه نخست',
    category: 'bridal',
    badge: 'پرفروش',
    popularity: 96,
    price: 320000,
    ingredients: 'پیونی صورتی، رانانکلوس، اکالیپتوس',
    tagline: 'پیونی صورتی و رانانکلوس، در نخستین روزهای فصل',
    description:
      'شکوفه نخست با پیونی‌های صورتی نیمه‌باز و رانانکلوس‌های نرم بسته می‌شود؛ ترکیبی که حال‌وهوای صبح یک روز بهاری را به خانه می‌آورد. ساقه‌ها با دست چیده و در کاغذ مات بسته‌بندی می‌شوند.',
    flowers: ['پیونی صورتی', 'رانانکلوس', 'اکالیپتوس', 'برگ زیتون'],
    images: ['/images/products/p1.jpg', '/images/products/d2.jpg', '/images/products/d4.jpg'],
    createdAt: '2026-09-12',
  },
  {
    id: 'mp-02',
    slug: 'abr-peoni',
    name: 'ابر پیونی',
    category: 'signature',
    badge: 'جدید',
    popularity: 88,
    price: 450000,
    ingredients: 'پیونی هلندی، رز باغی، اسطوخودوس',
    tagline: 'پیونی هلندی در اوج شکفتگی، با رز باغی و اسطوخودوس',
    description:
      'ابر پیونی برای لحظه‌هایی ساخته شده که می‌خواهید چیزی بیش از یک دسته‌گل هدیه بدهید. پیونی‌های هلندی در اوج شکفتگی، در کنار رزهای باغی و شاخه‌های اسطوخودوس، حجمی نرم و باشکوه می‌سازند.',
    flowers: ['پیونی هلندی', 'رز باغی', 'اسطوخودوس', 'آمارانتوس'],
    images: ['/images/products/p2.jpg', '/images/products/d5.jpg', '/images/products/d1.jpg'],
    createdAt: '2026-11-02',
  },
  {
    id: 'mp-03',
    slug: 'sobh-yas',
    name: 'صبح یاس',
    category: 'seasonal',
    badge: null,
    popularity: 74,
    price: 280000,
    ingredients: 'رز سفید، یاس، لیسیانتوس',
    tagline: 'رز سفید و یاس، برای لحظه‌هایی که باید آرام باشند',
    description:
      'صبح یاس ترکیبی روشن و آرام است؛ رزهای سفید با شکوفه‌های یاس و لیسیانتوس، دسته‌گلی می‌سازند که عطرش تا پایان روز در اتاق می‌ماند. مناسب برای تبریک، تشکر یا فقط برای دل خودتان.',
    flowers: ['رز سفید', 'یاس', 'لیسیانتوس', 'برگ زیتون'],
    images: ['/images/products/p3.jpg', '/images/products/d1.jpg', '/images/products/d6.jpg'],
    createdAt: '2026-08-21',
  },
  {
    id: 'mp-04',
    slug: 'peoni-va-zarshakhi',
    name: 'پیونی و زرشکی',
    category: 'signature',
    badge: 'پرفروش',
    popularity: 92,
    price: 390000,
    ingredients: 'پیونی زرشکی، رز قرمز تیره، شکوفه گیلاس',
    tagline: 'پیونی‌های زرشکی در دل رزهای قرمز تیره',
    description:
      'پیونی و زرشکی، سنگین و مخملی است؛ برای شب‌های سرد سال و لحظه‌هایی که می‌خواهید چیزی ماندگار بگویید. رنگ‌های تیره با شکوفه‌های کوچک گیلاس نرم شده‌اند.',
    flowers: ['پیونی زرشکی', 'رز قرمز تیره', 'شکوفه گیلاس', 'برگ بلوط'],
    images: ['/images/products/p4.jpg', '/images/products/d3.jpg', '/images/products/d7.jpg'],
    createdAt: '2026-10-05',
  },
  {
    id: 'mp-05',
    slug: 'bagh-abrishami',
    name: 'باغ ابریشمی',
    category: 'bridal',
    badge: null,
    popularity: 85,
    price: 520000,
    ingredients: 'رز باغی، پیونی، رانانکلوس',
    tagline: 'رز باغی و پیونی، بسته‌شده با روبان ابریشمی',
    description:
      'باغ ابریشمی برای روزهای مهم طراحی شده است؛ دسته‌گلی متعادل از رزهای باغی و پیونی که با روبانی از ابریشم مات بسته می‌شود. حجم و فرم آن برای عکاسی و مراسم عقد مناسب است.',
    flowers: ['رز باغی', 'پیونی', 'رانانکلوس', 'اکالیپتوس'],
    images: ['/images/products/p5.jpg', '/images/products/d4.jpg', '/images/products/d2.jpg'],
    createdAt: '2026-07-18',
  },
  {
    id: 'mp-06',
    slug: 'abrang',
    name: 'آبرنگ',
    category: 'seasonal',
    badge: 'جدید',
    popularity: 80,
    price: 350000,
    ingredients: 'لاله، لیسیانتوس، رز هلندی',
    tagline: 'ترکیبی از لاله و لیسیانتوس با رنگ‌های ملایم',
    description:
      'آبرنگ مثل یک نقاشی نیمه‌تمام است؛ لاله‌های روشن در کنار لیسیانتوس و رزهای هلندی، طیفی از رنگ‌های ملایم می‌سازند که در نور کم هم زنده به نظر می‌رسد.',
    flowers: ['لاله', 'لیسیانتوس', 'رز هلندی', 'برگ سرخس'],
    images: ['/images/products/p6.jpg', '/images/products/d3.jpg', '/images/products/d1.jpg'],
    createdAt: '2026-11-20',
  },
  {
    id: 'mp-07',
    slug: 'latāfat-bahari',
    name: 'لطافت بهاری',
    category: 'vase',
    badge: null,
    popularity: 70,
    price: 310000,
    ingredients: 'پیونی، رز اسپری، آمارانتوس',
    tagline: 'پیونی و رز اسپری در گلدانی از جنس آرامش',
    description:
      'لطافت بهاری در گلدان آماده تحویل می‌شود؛ پیونی‌های صورتی با رزهای اسپری و آمارانتوس، ترکیبی هستند که هفته‌ها روی میز می‌مانند و هر روز کمی بازتر می‌شوند.',
    flowers: ['پیونی', 'رز اسپری', 'آمارانتوس', 'اکالیپتوس'],
    images: ['/images/products/p7.jpg', '/images/products/d5.jpg', '/images/products/d6.jpg'],
    createdAt: '2026-06-30',
  },
]

export function withSizes(product) {
  return {
    ...product,
    sizes: sizes.map((size) => ({ ...size, price: product.price + size.extra })),
  }
}

export function publicProduct(product) {
  const { createdAt, ...rest } = product
  const category = categories.find((item) => item.id === product.category)
  return { ...withSizes(rest), categoryName: category ? category.name : '' }
}
