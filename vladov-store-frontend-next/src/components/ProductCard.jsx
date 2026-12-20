import React, { useState } from 'react';
import Icon from './Icon';
import SizePicker from './SizePicker';
import QuantitySelect from './QuantitySelect';
import { money } from '../format';
import { preferredSize } from '../productOptions';

export default function ProductCard({ product, favorite, onFavorite, onOpen, onAdd, available }) {
  const [size, setSize] = useState(() => preferredSize(product, available));
  const [quantity, setQuantity] = useState(1);
  const count = size ? available(size) : 0;
  const discount = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  function selectSize(value) {
    setSize(value);
    setQuantity(1);
  }

  return <article className="product-card">
    <div className="product-photo">
      <button className="photo-link" onClick={() => onOpen(product)} aria-label={'Виж ' + product.name}>
        <img src={product.image} alt={product.name} loading="lazy"/>
      </button>
      {discount > 0 && <span className="discount">−{discount}%</span>}
      <button className={'favorite-button ' + (favorite ? 'active' : '')} onClick={() => onFavorite(product.id)}
        aria-label={favorite ? 'Премахни от любими' : 'Добави в любими'} aria-pressed={favorite}>
        <Icon name="heart" size={20} filled={favorite}/>
      </button>
    </div>
    <div className="product-info">
      <div className="product-brand">{product.brand}</div>
      <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
      <div className="prices"><strong>{money(product.price)}</strong>{discount > 0 && <del>{money(product.originalPrice)}</del>}</div>
      <div className="card-options">
        <p className="field-label">Размер</p>
        <SizePicker sizes={product.sizes} value={size} onChange={selectSize} name={product.name} available={available}/>
        <p className="stock-note">{count ? 'Налични за добавяне: ' + count + ' бр.' : 'Няма наличност за добавяне'}</p>
        <QuantitySelect value={quantity} onChange={setQuantity} name={product.name} max={count}/>
        <button className="primary full" disabled={!count} onClick={() => onAdd(product, size, Math.min(quantity, count))}>
          <Icon name="bag" size={18}/> Добави в количката
        </button>
      </div>
    </div>
  </article>;
}
