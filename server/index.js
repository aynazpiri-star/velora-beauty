import crypto from 'node:crypto'
import express from 'express'
import { categories, products, publicProduct, sizes } from './catalog.js'
import { addCustomOrder, addMessage, addOrder, addSubscriber, getOrder } from './store.js'

const app = express()
const PORT = Number(process.env.PORT || 4000)

const SHIPPING_FEE = 60000
const FREE_SHIPPING_FROM = 500000

app.use(express.json({ limit: '100kb' }))

const isFilled = (value) => typeof value === 'string' && value.trim().length > 0
const orderNumber = () => `MP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/categories', (_req, res) => {
  res.json({ categories })
})

app.get('/api/products', (req, res) => {
  const { category, q, sort } = req.query
  let list = [...products]

  if (typeof category === 'string' && category && category !== 'all') {
    list = list.filter((product) => product.category === category)
  }

  if (typeof q === 'string' && q.trim()) {
    const needle = q.trim().toLowerCase()
    list = list.filter((product) =>
      `${product.name} ${product.ingredients} ${product.tagline} ${product.description}`
        .toLowerCase()
        .includes(needle),
    )
  }

  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      list.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      break
    default:
      list.sort((a, b) => b.popularity - a.popularity)
  }

  res.json({ products: list.map(publicProduct), total: list.length })
})

app.get('/api/products/:slug', (req, res) => {
  const product = products.find((item) => item.slug === req.params.slug)
  if (!product) {
    return res.status(404).json({ error: 'این دسته‌گل پیدا نشد.' })
  }
  res.json({ product: publicProduct(product) })
})

app.post('/api/orders', (req, res) => {
  const { items, customer, delivery, note, paymentMethod } = req.body || {}

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'سبد خرید شما خالی است.' })
  }

  const resolved = []
  for (const item of items) {
    const product = products.find((entry) => entry.id === item?.productId)
    if (!product) {
      return res.status(400).json({ error: 'یکی از گل‌های انتخابی در دسترس نیست.' })
    }
    const size = sizes.find((entry) => entry.id === item.sizeId) || sizes[0]
    const qty = Math.min(Math.max(Number.parseInt(item.qty, 10) || 1, 1), 20)
    const unitPrice = product.price + size.extra
    resolved.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      sizeId: size.id,
      sizeLabel: size.label,
      unitPrice,
      qty,
      lineTotal: unitPrice * qty,
    })
  }

  if (!isFilled(customer?.name) || !isFilled(customer?.phone)) {
    return res.status(400).json({ error: 'نام و شماره تماس برای ثبت سفارش لازم است.' })
  }
  if (!isFilled(delivery?.city) || !isFilled(delivery?.address)) {
    return res.status(400).json({ error: 'شهر و نشانی تحویل را کامل کنید.' })
  }

  const subtotal = resolved.reduce((sum, item) => sum + item.lineTotal, 0)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE

  const order = {
    id: orderNumber(),
    createdAt: new Date().toISOString(),
    status: 'در انتظار تأیید',
    items: resolved,
    subtotal,
    shipping,
    total: subtotal + shipping,
    customer,
    delivery,
    note: typeof note === 'string' ? note.slice(0, 1000) : '',
    paymentMethod: paymentMethod === 'card' ? 'card' : 'cash',
  }

  addOrder(order)
  res.status(201).json({ order })
})

app.get('/api/orders/:id', (req, res) => {
  const order = getOrder(req.params.id)
  if (!order) {
    return res.status(404).json({ error: 'سفارشی با این شماره پیدا نشد.' })
  }
  res.json({ order })
})

app.post('/api/custom-orders', (req, res) => {
  const { name, phone, style, colors, budget, date, notes } = req.body || {}
  if (!isFilled(name) || !isFilled(phone)) {
    return res.status(400).json({ error: 'نام و شماره تماس را وارد کنید.' })
  }
  const request = {
    id: `CR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name: name.trim(),
    phone: phone.trim(),
    style: typeof style === 'string' ? style : '',
    colors: typeof colors === 'string' ? colors : '',
    budget: typeof budget === 'string' ? budget : '',
    date: typeof date === 'string' ? date : '',
    notes: typeof notes === 'string' ? notes.slice(0, 1000) : '',
  }
  addCustomOrder(request)
  res.status(201).json({ request: { id: request.id } })
})

app.post('/api/contact', (req, res) => {
  const { name, phone, email, message } = req.body || {}
  if (!isFilled(name) || !isFilled(message)) {
    return res.status(400).json({ error: 'نام و متن پیام را وارد کنید.' })
  }
  addMessage({
    id: `MS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    createdAt: new Date().toISOString(),
    name: name.trim(),
    phone: typeof phone === 'string' ? phone.trim() : '',
    email: typeof email === 'string' ? email.trim() : '',
    message: message.slice(0, 2000),
  })
  res.status(201).json({ ok: true })
})

app.post('/api/newsletter', (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'نشانی ایمیل معتبر نیست.' })
  }
  addSubscriber(email)
  res.status(201).json({ ok: true })
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'مسیر مورد نظر پیدا نشد.' })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Maison Peonia API listening on ${PORT}`)
})
