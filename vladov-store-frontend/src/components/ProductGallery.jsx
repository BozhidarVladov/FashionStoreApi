import React, { useState } from 'react';
import { productImages } from '../productOptions';

export default function ProductGallery({ product }) {
  const images = productImages(product);
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return <div className="product-gallery">
    <button className={'gallery-main ' + (zoomed ? 'zoomed' : '')} onClick={() => setZoomed(value => !value)}
      aria-label={zoomed ? 'Намали снимката' : 'Увеличи снимката'} aria-pressed={zoomed}>
      <img src={images[selected]} alt={product.name + ' · снимка ' + (selected + 1)}/>
    </button>
    {images.length > 1 && <div className="gallery-thumbnails" aria-label="Снимки на артикула">
      {images.map((image, index) => <button key={image} className={index === selected ? 'selected' : ''}
        aria-label={'Снимка ' + (index + 1)} aria-pressed={index === selected}
        onClick={() => { setSelected(index); setZoomed(false); }}>
        <img src={image} alt=""/>
      </button>)}
    </div>}
  </div>;
}
