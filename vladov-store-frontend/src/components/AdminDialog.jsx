import React, { useState } from 'react';
import Dialog from './Dialog';
import ProductEditor from './ProductEditor';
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
  function save(values) {
    run(async () => {
      const sizes = Object.keys(values.stockBySize);
      await saveProduct({
        id: values.id,
        name: values.name.trim(),
        brand: values.brand.trim(),
        price: Number(values.price),
        originalPrice: values.originalPrice ? Number(values.originalPrice) : null,
        categoryId: Number(values.categoryId),
        imageUrl: values.imageUrl.trim(),
        description: values.description.trim(),
        sizes,
        stockBySize: Object.fromEntries(sizes.map(size => [size, Number(values.stockBySize[size])])),
        imageUrls: values.imageUrls.split('\n').map(url => url.trim()).filter(Boolean),
      }, token);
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
      </form> : form ? <ProductEditor initialForm={form} categories={categories} busy={busy}
        onSave={save} onCancel={() => setForm(null)}/> : <>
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
