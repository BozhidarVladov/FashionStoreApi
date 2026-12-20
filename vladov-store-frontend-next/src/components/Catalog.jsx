import React from 'react';
import Icon from './Icon';
import ProductCard from './ProductCard';

export default function Catalog({ store, searchOpen, onCloseSearch, onOpenProduct, onAdd }) {
  return <section className="catalog" id="catalog">
    <div className="catalog-heading">
      <div><p className="eyebrow section-label"><span></span> КАТАЛОГ</p><h2>{store.onlyFavorites ? 'Любими артикули' : 'Избрани артикули'}</h2></div>
      <label className="sort">Подреди по
        <select value={store.sort} onChange={event => store.setSort(event.target.value)}>
          <option value="featured">Препоръчани</option>
          <option value="asc">Цена: ниска към висока</option>
          <option value="desc">Цена: висока към ниска</option>
        </select>
      </label>
    </div>
    <div className="catalog-controls">
      <div className="category-list">{store.categories.map(category =>
        <button key={category} className={'chip ' + (store.category === category && !store.onlyFavorites ? 'selected' : '')}
          onClick={() => { store.setCategory(category); store.setOnlyFavorites(false); }}>{category}</button>
      )}</div>
      <label className="brand-select"><Icon name="sliders" size={17}/>
        <select aria-label="Филтър по марка" value={store.brand} onChange={event => store.setBrand(event.target.value)}>
          <option value="">Марка</option>{store.brands.map(brand => <option key={brand}>{brand}</option>)}
        </select>
      </label>
    </div>
    {searchOpen && <div className="search-field"><Icon name="search" size={20}/>
      <input autoFocus value={store.query} onChange={event => store.setQuery(event.target.value)} placeholder="Търси по име или марка"/>
      <button className="icon-button" onClick={onCloseSearch} aria-label="Затвори търсенето"><Icon name="close" size={18}/></button>
    </div>}
    <div className="result-count">{store.visibleProducts.length} артикула</div>
    {store.visibleProducts.length ? <div className="product-grid">
      {store.visibleProducts.map(product => <ProductCard key={product.id} product={product}
        favorite={store.favorites.includes(product.id)} onFavorite={store.toggleFavorite} onOpen={onOpenProduct}
        onAdd={onAdd} available={size => store.available(product, size)}/>)}
    </div> : <div className="empty"><p>Няма артикули с тези филтри.</p>
      <button className="primary" onClick={store.resetFilters}>Покажи всички</button></div>}
  </section>;
}
