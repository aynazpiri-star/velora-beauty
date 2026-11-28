import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/products';

const STORAGE_KEY = 'velora-cart-v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.filter((item) => item && getProduct(item.id) && item.qty > 0)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — cart still works for this session */
    }
  }, [items]);

  const add = (id, qty = 1) =>
    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: Math.min(9, item.qty + qty) } : item
        );
      }
      return [...prev, { id, qty }];
    });

  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  const setQty = (id, qty) =>
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, Math.min(9, Number(qty) || 1)) }
          : item
      )
    );

  const clear = () => setItems([]);

  const detailed = useMemo(
    () =>
      items
        .map((item) => ({ ...item, product: getProduct(item.id) }))
        .filter((item) => item.product),
    [items]
  );

  const count = detailed.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = detailed.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const value = { items: detailed, add, remove, setQty, clear, count, subtotal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
