import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'maison-peonia-bag-v1'
const MAX_QTY = 20

const CartContext = createContext(null)

function readStoredItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredItems)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage can be unavailable — the bag still works for this session */
    }
  }, [items])

  const addItem = (product, size, qty = 1) => {
    const amount = Math.min(Math.max(Number(qty) || 1, 1), MAX_QTY)
    const key = `${product.id}:${size.id}`
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: Math.min(item.qty + amount, MAX_QTY) } : item,
        )
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          sizeId: size.id,
          sizeLabel: size.label,
          unitPrice: size.price,
          qty: amount,
        },
      ]
    })
  }

  const updateQty = (key, qty) => {
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, qty: Math.min(Math.max(Number(qty) || 1, 1), MAX_QTY) } : item,
      ),
    )
  }

  const removeItem = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }

  const clear = () => setItems([])

  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)

  const value = useMemo(
    () => ({ items, addItem, updateQty, removeItem, clear, count, subtotal }),
    [items, count, subtotal],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
