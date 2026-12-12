import express from 'express'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const app = express()
const PORT = Number(process.env.API_PORT || 4000)
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'server', 'data')
const FILE = path.join(DATA_DIR, 'appointments.json')

const TREATMENTS = [
  'زیبایی دندان',
  'ایمپلنتولوژی',
  'ارتودنسی',
  'پیشگیری',
  'مشاوره عمومی',
]
const SLOTS = ['09:00', '10:30', '12:00', '14:00', '16:00', '18:00']

app.use(express.json({ limit: '64kb' }))

const toEnglishDigits = (value) =>
  String(value ?? '')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

const todayISO = () => {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

async function readAppointments() {
  try {
    const raw = await fs.readFile(FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// Serialize writes so two concurrent requests can't clobber the file.
let writeQueue = Promise.resolve()
function saveAppointment(record) {
  writeQueue = writeQueue.then(async () => {
    const all = await readAppointments()
    all.push(record)
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.writeFile(FILE, JSON.stringify(all, null, 2), 'utf8')
  })
  return writeQueue
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'yu-med-api' })
})

app.post('/api/appointments', async (req, res) => {
  const body = req.body ?? {}
  const name = String(body.name ?? '').trim()
  const phone = toEnglishDigits(body.phone).replace(/[\s-]/g, '')
  const treatment = String(body.treatment ?? '').trim()
  const date = String(body.date ?? '').trim()
  const time = toEnglishDigits(body.time).trim()

  const errors = {}
  if (name.length < 3 || name.length > 80) errors.name = 'invalid'
  if (!/^09\d{9}$/.test(phone)) errors.phone = 'invalid'
  if (!TREATMENTS.includes(treatment)) errors.treatment = 'invalid'
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < todayISO()) errors.date = 'invalid'
  if (!SLOTS.includes(time)) errors.time = 'invalid'

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors })
  }

  const record = {
    id: crypto.randomUUID(),
    reference: `YM-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
    name,
    phone,
    treatment,
    date,
    time,
    status: 'requested',
    createdAt: new Date().toISOString(),
  }

  try {
    await saveAppointment(record)
    res.status(201).json({ ok: true, reference: record.reference })
  } catch (error) {
    console.error('failed to store appointment', error)
    res.status(500).json({ ok: false })
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`YU.MED appointment API listening on ${PORT}`)
})
