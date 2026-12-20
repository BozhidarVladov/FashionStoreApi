import React from 'react';

export default function SizePicker({ sizes, value, onChange, name, available }) {
  if (!sizes.length) return <p className="field-note">Няма посочени размери.</p>;
  return <div className="size-picker" role="group" aria-label={'Размер за ' + name}>
    {sizes.map(size => {
      const count = available(size);
      return <button key={size} type="button" className={value === size ? 'selected' : ''}
        aria-pressed={value === size} disabled={count === 0}
        title={count ? count + ' бр. налични' : 'Изчерпан размер'}
        onClick={() => onChange(size)}>{size}</button>;
    })}
  </div>;
}
