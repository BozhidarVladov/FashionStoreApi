import React, { useState } from 'react';
import Dialog from './Dialog';
import { createOrder } from '../services/ordersApi';
import { money } from '../format';

export default function CheckoutDialog({ cart, total, onClose, onComplete, onBack, canSubmit, onRefresh }) {
  const [details, setDetails] = useState({
    fullName: '', userEmail: '', phoneNumber: '', city: '', deliveryAddress: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const shipping = total >= 100 ? 0 : 5;

  function updateField(event) {
    const { name, value } = event.target;
    setDetails(previous => ({ ...previous, [name]: value }));
  }
  async function submit(event) {
    event.preventDefault();
    if (submitting || !canSubmit) return;
    setSubmitting(true);
    setError('');
    try {
      await createOrder(details, cart);
      onComplete();
    } catch (requestError) {
      setError(requestError.message || 'Няма връзка с магазина. Опитай отново.');
      onRefresh();
    } finally {
      setSubmitting(false);
    }
  }

  return <Dialog title="Данни за поръчка" onClose={() => { if (!submitting) onClose(); }}>
    <form className="checkout-form" onSubmit={submit}>
      <p className="eyebrow">VLADOV FASHION STORE</p><h2>Данни за поръчка</h2>
      <p className="field-note">Попълни данните за доставка. Плащането е с наложен платеж.</p>
      <div className="checkout-fields">
        {[
          ['fullName', 'Име и фамилия', 'text', 'name'],
          ['userEmail', 'Имейл', 'email', 'email'],
          ['phoneNumber', 'Телефон', 'tel', 'tel'],
          ['city', 'Град или село', 'text', 'address-level2'],
          ['deliveryAddress', 'Адрес или офис на куриер', 'text', 'street-address'],
        ].map(([name, label, type, autoComplete]) => <label key={name}>{label}
          <input required type={type} name={name} autoComplete={autoComplete} value={details[name]} onChange={updateField}/>
        </label>)}
      </div>
      <div className="summary-row"><span>Артикули</span><span>{money(total)}</span></div>
      <div className="summary-row"><span>Доставка</span><span>{shipping ? money(shipping) : 'Безплатна'}</span></div>
      <div className="cart-total"><span>Общо с доставка</span><strong>{money(total + shipping)}</strong></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {!canSubmit && <p className="form-error">Наличността е променена. Върни се към количката.</p>}
      <button className="primary full" type="submit" disabled={submitting || !canSubmit}>{submitting ? 'Изпращане…' : 'Потвърди поръчката'}</button>
      <button className="secondary full" type="button" disabled={submitting} onClick={onBack}>Назад към количката</button>
    </form>
  </Dialog>;
}
