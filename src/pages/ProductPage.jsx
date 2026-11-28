import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import ProductCard from '../components/ProductCard';
import WatchVisual from '../components/WatchVisual';
import { categoryTitle, getProduct, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { faNum, toman } from '../lib/format';

export default function ProductPage() {
  const { id } = useParams();
  const product = getProduct(id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <PageLayout>
        <div className="shell flex flex-col items-center justify-center py-32 text-center">
          <p className="text-2xl font-bold">این ساعت پیدا نشد</p>
          <p className="mt-3 text-[13px] text-choco/50">
            ممکن است نشانی را اشتباه وارد کرده باشید.
          </p>
          <Link to="/shop" className="btn-solid mt-8">
            بازگشت به فروشگاه
          </Link>
        </div>
      </PageLayout>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);
  const fallbackRelated = products.filter((p) => p.id !== product.id).slice(0, 3);

  const addToCart = () => {
    add(product.id, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <PageLayout>
      <section className="shell pt-8">
        <nav className="flex flex-wrap items-center gap-2 text-[11px] text-choco/45">
          <Link to="/" className="transition-colors hover:text-choco">
            خانه
          </Link>
          <span>/</span>
          <Link to="/shop" className="transition-colors hover:text-choco">
            فروشگاه
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${product.category}`}
            className="transition-colors hover:text-choco"
          >
            {categoryTitle(product.category)}
          </Link>
          <span>/</span>
          <span className="text-choco/70">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-1 overflow-hidden rounded-[28px] bg-gradient-to-b from-cream via-sand-100 to-sand-200 md:rounded-[34px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(255,255,255,0.7),transparent_60%)]" />
            <WatchVisual
              variant={product.variant}
              title={product.name}
              className="relative mx-auto h-[62vh] max-h-[620px] w-auto py-6"
            />
            <span className="absolute right-5 top-5 rounded-full bg-white/60 px-3 py-1 text-[10px] tracking-[0.18em] text-choco/70 backdrop-blur-sm">
              {product.en}
            </span>
          </div>

          <div className="order-2 flex flex-col justify-center">
            <p className="text-[10px] tracking-[0.34em] text-choco/45">
              {categoryTitle(product.category)}
            </p>
            <h1 className="mt-4 text-[30px] font-bold leading-tight sm:text-[38px]">
              {product.name}
            </h1>
            <p className="mt-2 text-[11px] tracking-[0.26em] text-choco/40" dir="ltr">
              {product.en}
            </p>

            <p className="num mt-6 text-lg font-medium text-choco">{toman(product.price)}</p>
            <p className="mt-1 text-[11px] text-choco/45">شامل مالیات و ارسال بیمه‌شده</p>

            <p className="mt-7 max-w-lg text-[13px] leading-7 text-choco/65">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-choco/15">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="flex h-11 w-11 items-center justify-center text-lg text-choco/60 transition-colors hover:text-choco"
                >
                  −
                </button>
                <span className="num w-8 text-center text-sm">{faNum(qty)}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                  aria-label="افزایش تعداد"
                  className="flex h-11 w-11 items-center justify-center text-lg text-choco/60 transition-colors hover:text-choco"
                >
                  +
                </button>
              </div>

              <button type="button" onClick={addToCart} className="btn-solid flex-1 sm:flex-none">
                {added ? 'به سبد افزوده شد' : 'افزودن به سبد'}
              </button>

              {added && (
                <Link
                  to="/cart"
                  className="link-underline text-[12px] font-medium text-choco/70"
                >
                  مشاهده‌ی سبد
                </Link>
              )}
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-choco/10 pt-8 sm:grid-cols-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex items-baseline justify-between gap-4 border-b border-choco/5 pb-3">
                  <dt className="text-[11px] text-choco/45">{key}</dt>
                  <dd className="text-[12px] text-choco/80">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-20">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-[22px] font-bold sm:text-[26px]">شاید این‌ها را هم بپسندید</h2>
            <Link to="/shop" className="link-underline text-[12px] text-choco/60">
              همه‌ی ساعت‌ها
            </Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {(related.length ? related : fallbackRelated).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
