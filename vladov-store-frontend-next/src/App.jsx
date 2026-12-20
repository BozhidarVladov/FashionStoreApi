import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Catalog from './components/Catalog';
import ProductDialog from './components/ProductDialog';
import CartDialog from './components/CartDialog';
import CheckoutDialog from './components/CheckoutDialog';
import AdminDialog from './components/AdminDialog';
import OrdersDialog from './components/OrdersDialog';
import Icon from './components/Icon';
import { useStore } from './hooks/useStore';
import { useCatalog } from './hooks/useCatalog';

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Storefront({ products, status, retry, refresh }) {
  const store = useStore(products, status);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 2800);
    return () => clearTimeout(timer);
  }, [notice]);

  function openCatalog() {
    store.resetFilters();
    scrollToSection('catalog');
  }
  function selectBrand(brand) {
    store.resetFilters();
    store.setBrand(brand);
    scrollToSection('catalog');
  }
  function showFavorites() {
    store.resetFilters();
    store.setOnlyFavorites(true);
    scrollToSection('catalog');
  }
  function addProduct(product, size, quantity) {
    if (!store.addToCart(product, size, quantity)) {
      setNotice('Недостатъчна наличност за този размер');
      return;
    }
    setSelectedProduct(null);
    setNotice('Добавено в количката');
  }

  return <>
    <Header cartCount={store.cartCount} onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      onCatalog={openCatalog} onBrands={() => scrollToSection('brands')}
      onSearch={() => { setSearchOpen(true); scrollToSection('catalog'); }}
      onFavorites={showFavorites} onCart={() => setCartOpen(true)} onOrders={() => setOrdersOpen(true)}/>
    <main>
      {status === 'demo' && <div className="connection-note" role="status">
        API не отговаря. Показваме пробни данни.
        <button onClick={retry}>Опитай отново</button>
      </div>}
      <section className="hero">
        <div className="hero-copy"><div className="hero-content">
          <div className="eyebrow hero-label"><span></span> STREETWEAR КОЛЕКЦИЯ</div>
          <h1>Големи марки.<br/><em>Добри цени.</em></h1>
          <p>Подбрани суитшърти и якета от любимите ти марки.</p>
          <button className="primary" onClick={openCatalog}>Разгледай каталога <Icon name="arrow" size={20}/></button>
        </div></div>
        <div className="hero-image" role="img" aria-label="Модна визия с яке"/>
      </section>
      {store.brands.length > 0 && <section className="brand-strip" id="brands" aria-label="Марки">
        <div className="brand-strip-inner"><span className="brand-label">МАРКИ</span>
          {store.brands.map((brand, index) => <button key={brand} className={'brand-logo brand-' + index}
            onClick={() => selectBrand(brand)}>{brand}</button>)}
        </div>
      </section>}
      <Catalog store={store} searchOpen={searchOpen} onCloseSearch={() => { setSearchOpen(false); store.setQuery(''); }}
        onOpenProduct={setSelectedProduct} onAdd={addProduct}/>
    </main>
    <footer><span>VLADOV FASHION STORE</span>{status === 'live' && <button onClick={() => setAdminOpen(true)}>Управление</button>}</footer>
    {selectedProduct && <ProductDialog key={selectedProduct.id} product={selectedProduct}
      onClose={() => setSelectedProduct(null)} onAdd={addProduct} available={size => store.available(selectedProduct, size)}/>}
    {cartOpen && <CartDialog products={products} cart={store.cart} total={store.cartTotal}
      onChangeQuantity={store.changeQuantity} onClose={() => setCartOpen(false)} canCheckout={status === 'live' && store.cartValid}
      isLive={status === 'live'}
      onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}/>}
    {checkoutOpen && <CheckoutDialog cart={store.cart} total={store.cartTotal}
      onClose={() => setCheckoutOpen(false)} onBack={() => { setCheckoutOpen(false); setCartOpen(true); }}
      canSubmit={store.cartValid} onRefresh={refresh}
      onComplete={() => { store.recordOrder(); setCheckoutOpen(false); setNotice('Поръчката е приета успешно'); refresh(); }}/>}
    {adminOpen && <AdminDialog products={products} onClose={() => setAdminOpen(false)} onRefresh={refresh}/>}
    {ordersOpen && <OrdersDialog orders={store.orders} onClose={() => setOrdersOpen(false)}/>}
    {notice && <div className="toast" role="status">{notice}</div>}
  </>;
}

export default function App() {
  const catalog = useCatalog();
  if (catalog.status === 'loading') return <div className="connection-note" role="status">Зареждане на каталога…</div>;
  return <Storefront key={catalog.status} products={catalog.products} status={catalog.status} retry={catalog.retry} refresh={catalog.refresh}/>;
}
