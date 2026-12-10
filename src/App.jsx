import { useCallback, useEffect, useRef, useState } from 'react'
import { CartProvider, useCart } from './context/CartContext'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import Story from './components/Story'
import EditorialGrid from './components/EditorialGrid'
import Moodboard from './components/Moodboard'
import PromoBanner from './components/PromoBanner'
import ContactNewsletter from './components/ContactNewsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ProductModal from './components/ProductModal'
import Toast from './components/Toast'

function Storefront() {
  const { addItem } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = useCallback((message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }, [])

  const handleAdd = useCallback(
    (product, quantity = 1) => {
      addItem(product, quantity)
      showToast(`${product.name} به سبد خرید اضافه شد`)
    },
    [addItem, showToast],
  )

  const browseProducts = useCallback(() => {
    setCartOpen(false)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <Header onOpenCart={() => setCartOpen(true)} />

      <main>
        <Hero onOpenProduct={setActiveProduct} />
        <ProductSection onOpenProduct={setActiveProduct} onAdd={handleAdd} />
        <Story />
        <EditorialGrid onAdd={handleAdd} onOpenProduct={setActiveProduct} />
        <Moodboard />
        <PromoBanner onOpenProduct={setActiveProduct} />
        <ContactNewsletter />
      </main>

      <Footer />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onBrowse={browseProducts} />
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAdd={(product, quantity) => {
          handleAdd(product, quantity)
          setActiveProduct(null)
        }}
      />
      <Toast message={toast} />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  )
}
