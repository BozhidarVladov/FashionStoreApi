import React from 'react';
import Dialog from './Dialog';
import { money } from '../format';
import { stockFor } from '../productOptions';

export default function CartDialog({ products, cart, total, onChangeQuantity, onClose, onCheckout, canCheckout, isLive }) {
  const shipping = total >= 100 || total === 0 ? 0 : 5;
  return <Dialog title="Количка" onClose={onClose}>
    <div className="cart-content">
      <p className="eyebrow">VLADOV FASHION STORE</p><h2>Твоята количка</h2>
      {cart.length === 0 ? <p>Количката е празна.</p> : <>
        <div className="cart-items">{cart.map(item => {
          const product = products.find(p => p.id === item.id);
          if (!product) return null;
          return <div className="cart-item" key={item.id + ':' + item.size}>
            <img src={product.image} alt=""/>
            <div className="cart-item-info"><strong>{product.name}</strong>
              <p>Размер {item.size} · {money(product.price)} / бр.</p>
              <div className="quantity">
                <button onClick={() => onChangeQuantity(item.id, item.size, -1)} aria-label="Намали">−</button>
                <span>{item.quantity}</span>
                <button disabled={item.quantity >= stockFor(product, item.size)} onClick={() => onChangeQuantity(item.id, item.size, 1)} aria-label="Увеличи">+</button>
              </div>
              {item.quantity > stockFor(product, item.size) && <p className="form-error">Наличността е променена. Намали количеството.</p>}
              <button className="text-button" onClick={() => onChangeQuantity(item.id, item.size, -item.quantity)}>Премахни</button>
            </div>
            <strong>{money(product.price * item.quantity)}</strong>
          </div>;
        })}</div>
        <div className="summary-row"><span>Артикули</span><span>{money(total)}</span></div>
        <div className="summary-row"><span>Доставка</span><span>{shipping ? money(shipping) : 'Безплатна'}</span></div>
        <div className="cart-total"><span>Общо с доставка</span><strong>{money(total + shipping)}</strong></div>
        {canCheckout && <button className="primary full" onClick={onCheckout}>Към поръчката</button>}
        {!canCheckout && <p className="demo-note">{isLive ? 'Провери количествата в количката.' : 'Пробен каталог. Поръчки не се изпращат.'}</p>}
      </>}
      <button className="secondary full" onClick={onClose}>Продължи разглеждането</button>
    </div>
  </Dialog>;
}
