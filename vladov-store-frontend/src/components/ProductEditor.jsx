import React, { useState } from 'react';

const fields = [
  ['name', 'Име', 'text'],
  ['brand', 'Марка', 'text'],
  ['price', 'Цена (€)', 'number'],
  ['originalPrice', 'Стара цена (€)', 'number'],
  ['imageUrl', 'Основна снимка (адрес)', 'text'],
];

export default function ProductEditor({ initialForm, categories, busy, onSave, onCancel }) {
  const [form, setForm] = useState(initialForm);

  function change(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function changeStock(size, value) {
    setForm(previous => ({
      ...previous,
      stockBySize: { ...previous.stockBySize, [size]: value },
    }));
  }

  function submit(event) {
    event.preventDefault();
    onSave(form);
  }

  return <form className="admin-form" onSubmit={submit}>
    {fields.map(([name, label, type]) => <label key={name}>{label}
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
          onChange={event => changeStock(size, event.target.value)}/>
      </label>)}
    </div></fieldset>
    <div className="admin-actions">
      <button className="primary" disabled={busy}>Запази</button>
      <button type="button" className="secondary" onClick={onCancel} disabled={busy}>Отказ</button>
    </div>
  </form>;
}
