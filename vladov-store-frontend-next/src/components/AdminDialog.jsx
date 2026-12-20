import React, { useState } from 'react';
import Dialog from './Dialog';
import { adminLogin, removeProduct, saveProduct } from '../services/adminApi';

function emptyForm() {
  return { name: '', brand: '', price: '', originalPrice: '', categoryId: '', imageUrl: '',
    description: '', imageUrls: '', stockBySize: { S: 0, M: 0, L: 0, XL: 0 } };
}

function editForm(product) {
  return { ...product, originalPrice: product.originalPrice ?? '',
    imageUrl: product.image, imageUrls: product.imageUrls.join('\n'),
    stockBySize: Object.fromEntries(product.sizes.map(size => [size, product.stockBySize[size] || 0])) };
}

export default function AdminDialog({ products, onClose, onRefresh }) {
  const [token, setToken] = useState('');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const categories = [...new Map(products.map(product => [product.categoryId, product.category])).entries()]
    .filter(([id]) => id);

  async function run(action) {
    if (busy) return;
    setBusy(true);
    setMessage('');
    try { await action(); }
    catch (error) { setMessage(error.message || 'Няма връзка със сървъра.'); }
    finally { setBusy(false); }
  }
  function login(event) {
    event.preventDefault();
    run(async () => {
      const value = await adminLogin(credentials.email, credentials.password);
      setToken(value);
      setCredentials({ email: '', password: '' });
    });
  }
  function change(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }
  function save(event) {
    event.preventDefault();
    run(async () => {
      const sizes = Object.keys(form.stockBySize);
      await saveProduct({ id: form.id, name: form.name.trim(), brand: form.brand.trim(),
        price: Number(form.price), originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        categoryId: Number(form.categoryId), imageUrl: form.imageUrl.trim(), description: form.description.trim(),
        sizes, stockBySize: Object.fromEntries(sizes.map(size => [size, Number(form.stockBySize[size])])),
        imageUrls: form.imageUrls.split('\n').map(url => url.trim()).filter(Boolean) }, token);
      setForm(null);
      setMessage('Промените са запазени.');
      await onRefresh();
    });
  }
  function remove(product) {
    if (!window.confirm('Да премахнем ли „' + product.name + '“ от каталога?')) return;
    run(async () => {
      await removeProduct(product.id, token);
      setMessage('Артикулът е премахнат от каталога.');
      await onRefresh();
    });
  }

  return <Dialog title="Управление на каталога" onClose={() => { if (!busy) onClose(); }}>
    <div className="admin-content">
      <p className="eyebrow">VLADOV FASHION STORE</p><h2>Управление на каталога</h2>
      {!token ? <form className="admin-form" onSubmit={login}>
        <label>Имейл<input type="email" required autoComplete="username" value={credentials.email}
          onChange={event => setCredentials({ ...credentials, email: event.target.value })}/></label>
        <label>Парола<input type="password" required autoComplete="current-password" value={credentials.password}
          onChange={event => setCredentials({ ...credentials, password: event.target.value })}/></label>
        <button className="primary" disabled={busy}>Вход</button>
      </form> : form ? <form className="admin-form" onSubmit={save}>
        {[
          ['name', 'Име', 'text'], ['brand', 'Марка', 'text'], ['price', 'Цена (€)', 'number'],
          ['originalPrice', 'Стара цена (€)', 'number'], ['imageUrl', 'Основна снимка (адрес)', 'text'],
        ].map(([name, label, type]) => <label key={name}>{label}
          <input name={name} type={type} min={type === 'number' ? '0.01' : undefined}
            step={type === 'number' ? '0.01' : undefined} required={name !== 'originalPrice'}
            value={form[name]} onChange={change}/>
        </label>)}
        <label>Категория<select name="categoryId" required value={form.categoryId} onChange={change}>
          <option value="">Избери категория</option>
          {categories.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
        <label>Описание<textarea name="description" value={form.description} onChange={change}/></label>
        <label>Допълнителни снимки, по един адрес на ред
          <textarea name="imageUrls" value={form.imageUrls} onChange={change}/></label>
        <fieldset><legend>Наличности</legend><div className="admin-stock">
          {Object.entries(form.stockBySize).map(([size, quantity]) => <label key={size}>{size}
            <input type="number" min="0" step="1" required value={quantity}
              onChange={event => setForm(previous => ({ ...previous,
                stockBySize: { ...previous.stockBySize, [size]: event.target.value } }))}/>
          </label>)}
        </div></fieldset>
        <div className="admin-actions"><button className="primary" disabled={busy}>Запази</button>
          <button type="button" className="secondary" onClick={() => setForm(null)} disabled={busy}>Отказ</button></div>
      </form> : <>
        <div className="admin-actions"><button className="primary" onClick={() => setForm(emptyForm())}>Нов артикул</button>
          <button className="secondary" onClick={() => { setToken(''); setMessage(''); }}>Изход</button></div>
        {products.map(product => <div className="admin-row" key={product.id}>
          <span>{product.name}</span><button onClick={() => setForm(editForm(product))}>Редактирай</button>
          <button disabled={busy} onClick={() => remove(product)}>Премахни</button>
        </div>)}
      </>}
      {message && <p role="status">{message}</p>}
    </div>
  </Dialog>;
}
