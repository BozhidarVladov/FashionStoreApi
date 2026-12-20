import React from 'react';
import Dialog from './Dialog';
import { money } from '../format';

export default function OrdersDialog({ orders, onClose }) {
  return <Dialog title="Поръчки в този браузър" onClose={onClose}>
    <div className="cart-content">
      <p className="eyebrow">VLADOV FASHION STORE</p>
      <h2>Поръчки</h2>
      <p className="field-note">Показани са поръчките, направени от този браузър.</p>
      {orders.length === 0 ? <p>Все още няма поръчки.</p> : orders.map((order, index) => {
        const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shipping = subtotal >= 100 ? 0 : 5;
        return <section className="order-entry" key={order.date + ':' + index}>
          <strong>{new Date(order.date).toLocaleString('bg-BG')}</strong>
          {order.items.map((item, itemIndex) => <div className="summary-row" key={itemIndex}>
            <span>{item.name} · {item.size} · {item.quantity} бр.</span>
            <span>{money(item.price * item.quantity)}</span>
          </div>)}
          <div className="cart-total"><span>Общо с доставка</span><span>{money(subtotal + shipping)}</span></div>
        </section>;
      })}
      <button className="secondary full" onClick={onClose}>Затвори</button>
    </div>
  </Dialog>;
}
