import React, { useState } from 'react';
import Dialog from './Dialog';
import Icon from './Icon';
import SizePicker from './SizePicker';
import QuantitySelect from './QuantitySelect';
import ProductGallery from './ProductGallery';
import SizeGuide from './SizeGuide';
import { money } from '../format';
import { preferredSize } from '../productOptions';

export default function ProductDialog({ product, onClose, onAdd, available }) {
  const [size, setSize] = useState(() => preferredSize(product, available));
  const [quantity, setQuantity] = useState(1);
  const count = size ? available(size) : 0;

  return <Dialog title={product.name} onClose={onClose}>
    <div className="product-dialog">
      <ProductGallery product={product}/>
      <div className="detail-content">
        <p className="eyebrow">{product.brand}</p><h2>{product.name}</h2>
        <div className="prices"><strong>{money(product.price)}</strong>{product.originalPrice > product.price && <del>{money(product.originalPrice)}</del>}</div>
        {product.description && <p className="product-description">{product.description}</p>}
        <p className="field-label">Размер</p>
        <SizePicker sizes={product.sizes} value={size} name={product.name} available={available}
          onChange={value => { setSize(value); setQuantity(1); }}/>
        <p className="stock-note">{count ? 'Налични за добавяне: ' + count + ' бр.' : 'Няма наличност за добавяне'}</p>
        <SizeGuide product={product}/>
        <QuantitySelect value={quantity} onChange={setQuantity} name={product.name} max={count}/>
        <button className="primary full" disabled={!count} onClick={() => onAdd(product, size, Math.min(quantity, count))}>
          <Icon name="bag" size={19}/> Добави в количката
        </button>
      </div>
    </div>
  </Dialog>;
}
