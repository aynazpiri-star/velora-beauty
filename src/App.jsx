import { useEffect, useState } from 'react'
import { useCart } from './context/CartContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Shop from './components/Shop'
import Philosophy from './components/Philosophy'
import Editorial from './components/Editorial'
import Recommended from './components/Recommended'
import Moodboard from './components/Moodboard'
import BrandCollage from './components/BrandCollage'
import PromoBanner from './components/PromoBanner'
import Contact from './components/Contact'
import CartDrawer from './components/CartDrawer'
import ProductModal from './components/ProductModal'

function Toast() {
  const { toast } = useCart()
  return (
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
      {toast}
    </div>
  )
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)

  useEffect(() => {
    document.body.classList.toggle('no-scroll', cartOpen || Boolean(activeProduct))
    return () => document.body.classList.remove('no-scroll')
  }, [cartOpen, activeProduct])

  return (
    <>
      <Header onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero />
        <div className="stack">
          <Shop onOpen={setActiveProduct} />
          <Philosophy />
          <Editorial />
          <Recommended onOpen={setActiveProduct} />
          <Moodboard />
          <BrandCollage />
          <PromoBanner />
          <Contact />
        </div>
      </main>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
      <Toast />
    </>
  )
}
