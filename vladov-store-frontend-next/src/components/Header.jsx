import React from 'react';
import Icon from './Icon';

function Logo() {
  return <span className="logo-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M5 8h8l7 19L27 8h8L23 34h-6Z" fill="currentColor"/><path d="M17 8h6l-3 9Z" fill="currentColor"/></svg></span>;
}

export default function Header({ cartCount, onHome, onCatalog, onBrands, onSearch, onFavorites, onCart, onOrders }) {
  return <>
    <div className="announcement"><span className="sparkle">✦</span> Подбрани модни марки на аутлет цени</div>
    <header className="site-header">
      <div className="header-inner">
        <button className="logo" onClick={onHome} aria-label="Vladov Fashion Store, начало">
          <Logo/><span className="logo-text">VLADOV<span>FASHION STORE</span></span>
        </button>
        <nav className="main-nav" aria-label="Основна навигация">
          <button onClick={onCatalog}>Каталог</button>
          <button onClick={onBrands}>Марки</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Търсене" onClick={onSearch}><Icon name="search"/></button>
          <button className="icon-button" aria-label="Любими" onClick={onFavorites}><Icon name="heart"/></button>
          <button className="icon-button" aria-label="Поръчки в този браузър" onClick={onOrders}><Icon name="receipt"/></button>
          <button className="bag-button" onClick={onCart} aria-label={'Количка, ' + cartCount + ' артикула'}>
            <Icon name="bag"/><span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  </>;
}
