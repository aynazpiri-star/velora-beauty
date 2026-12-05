import fs from 'node:fs'
import path from 'node:path'

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data')
const DB_FILE = path.join(DATA_DIR, 'db.json')

const EMPTY = { orders: [], customOrders: [], messages: [], subscribers: [] }

function read() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8')
    return { ...EMPTY, ...JSON.parse(raw) }
  } catch {
    return { ...EMPTY }
  }
}

function write(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  const tmp = `${DB_FILE}.tmp`
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2))
  fs.renameSync(tmp, DB_FILE)
}

export function getOrder(id) {
  return read().orders.find((order) => order.id === id) || null
}

export function addOrder(order) {
  const db = read()
  db.orders.unshift(order)
  write(db)
  return order
}

export function addCustomOrder(request) {
  const db = read()
  db.customOrders.unshift(request)
  write(db)
  return request
}

export function addMessage(message) {
  const db = read()
  db.messages.unshift(message)
  write(db)
  return message
}

export function addSubscriber(email) {
  const db = read()
  const exists = db.subscribers.some((item) => item.email === email)
  if (!exists) {
    db.subscribers.unshift({ email, createdAt: new Date().toISOString() })
    write(db)
  }
  return !exists
}
