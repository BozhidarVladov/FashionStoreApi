import React from 'react';

// Nike men's tops, converted from the published inch ranges to centimetres.
const nikeChest = { S: '89–95', M: '95–104', L: '104–112', XL: '112–123' };

export default function SizeGuide({ product }) {
  const nike = product.brand === 'Nike';
  return <details className="size-guide">
    <summary>Таблица с размери</summary>
    <p>Измери обиколката на гърдите през най-широката част, с хоризонтална лента.</p>
    <table>
      <thead><tr><th>Размер</th><th>{nike ? 'Гърди, см' : 'Наличност'}</th></tr></thead>
      <tbody>{product.sizes.map(size => <tr key={size}>
        <td>{size}</td><td>{nike && nikeChest[size] ? nikeChest[size] : (product.stockBySize[size] || 0) + ' бр.'}</td>
      </tr>)}</tbody>
    </table>
    {nike && <p>Ориентировъчни мерки за мъжки горни дрехи. <a href="https://www.nike.com/id/size-fit/mens-tops-alpha" target="_blank" rel="noreferrer">Таблица на Nike</a></p>}
    {!nike && <p>Мерките зависят от марката и кройката. За точни мерки провери таблицата на производителя.</p>}
  </details>;
}
