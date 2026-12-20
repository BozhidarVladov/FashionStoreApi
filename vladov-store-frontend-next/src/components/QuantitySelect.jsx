import React from 'react';

export default function QuantitySelect({ value, onChange, name, max }) {
  const count = Math.min(10, Math.max(1, max));
  return <label className="quantity-select">Количество
    <select value={Math.min(value, count)} disabled={max < 1}
      onChange={event => onChange(Number(event.target.value))} aria-label={'Количество за ' + name}>
      {Array.from({ length: count }, (_, index) => index + 1).map(quantity =>
        <option key={quantity} value={quantity}>{quantity}</option>)}
    </select>
  </label>;
}
