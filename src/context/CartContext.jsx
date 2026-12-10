import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findProduct } from '../data/products'

const STORAGE_KEY = 'lumiel-cart-v1'

const CartContext = createContext(null)

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && typeof item.id === 'string' && Number(item.qty) > 0)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage can be unavailable in private mode — the cart still works in memory */
    }
  }, [items])

  const addItem = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item,
        )
      }
      return [...prev, { id: product.id, qty: quantity }]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, qty: quantity } : item)),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const detailed = useMemo(
    () =>
      items
        .map((item) => ({ ...item, product: findProduct(item.id) }))
        .filter((item) => Boolean(item.product)),
    [items],
  )

  const count = useMemo(() => detailed.reduce((sum, item) => sum + item.qty, 0), [detailed])
  const total = useMemo(
    () => detailed.reduce((sum, item) => sum + item.qty * item.product.price, 0),
    [detailed],
  )

  const value = useMemo(
    () => ({
      items: detailed,
      count,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [detailed, count, total, addItem, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
