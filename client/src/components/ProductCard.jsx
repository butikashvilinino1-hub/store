import { useState } from 'react';

export default function ProductCard({ product, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(String(product.price));
  const [inStock, setInStock] = useState(Boolean(product.inStock));
  const [busy, setBusy] = useState(false);
  const [cardError, setCardError] = useState('');

  function startEdit() {
    setName(product.name);
    setPrice(String(product.price));
    setInStock(Boolean(product.inStock));
    setCardError('');
    setIsEditing(true);
  }

  function cancelEdit() {
    setCardError('');
    setIsEditing(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setCardError('შეიყვანეთ პროდუქტის სახელი');
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setCardError('ფასი უნდა იყოს 0 ან მეტი');
      return;
    }

    setBusy(true);
    setCardError('');
    try {
      await onUpdate(product._id, {
        name: trimmedName,
        price: numericPrice,
        inStock,
      });
      setIsEditing(false);
    } catch (err) {
      setCardError(err.response?.data?.message || 'განახლება ვერ მოხერხდა');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setCardError('');
    try {
      await onDelete(product._id);
    } catch (err) {
      setCardError(err.response?.data?.message || 'წაშლა ვერ მოხერხდა');
      setBusy(false);
    }
  }

  if (isEditing) {
    return (
      <form className="product-card product-card--editing" onSubmit={handleSave}>
        <div className="field">
          <label>სახელი</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={busy}
            required
          />
        </div>

        <div className="field">
          <label>ფასი (₾)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={busy}
            required
          />
        </div>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            disabled={busy}
          />
          <span>მარაგშია</span>
        </label>

        {cardError && <p className="inline-error">{cardError}</p>}

        <div className="card-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'ინახება...' : 'შენახვა'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={cancelEdit}
            disabled={busy}
          >
            გაუქმება
          </button>
        </div>
      </form>
    );
  }

  return (
    <article className="product-card">
      <div className="product-card__header">
        <h3 className="product-card__title">{product.name}</h3>
        <span className={`badge ${product.inStock ? 'badge--in' : 'badge--out'}`}>
          {product.inStock ? 'მარაგშია' : 'ამოწურულია'}
        </span>
      </div>

      <p className="product-card__price">{Number(product.price).toFixed(2)} ₾</p>

      {cardError && <p className="inline-error">{cardError}</p>}

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={startEdit}
          disabled={busy}
        >
          რედაქტირება
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={busy}
        >
          {busy ? 'იშლება...' : 'წაშლა'}
        </button>
      </div>
    </article>
  );
}
