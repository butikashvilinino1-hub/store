import { useState } from 'react';
import { createProduct } from '../api/productsApi';

export default function AddProductPage({ onNavigate }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [inStock, setInStock] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setError('შეიყვანეთ პროდუქტის სახელი');
      return;
    }
    if (price === '' || Number.isNaN(numericPrice) || numericPrice < 0) {
      setError('შეიყვანეთ სწორი ფასი (0 ან მეტი)');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await createProduct({
        name: trimmedName,
        price: numericPrice,
        inStock,
      });
      onNavigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message || 'პროდუქტის შენახვა ვერ მოხერხდა'
      );
      setSubmitting(false);
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <h2>ახალი პროდუქტის დამატება</h2>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="product-name">სახელი</label>
          <input
            id="product-name"
            type="text"
            placeholder="მაგ: ლეპტოპი"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="product-price">ფასი (₾)</label>
          <input
            id="product-price"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={submitting}
            required
          />
        </div>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            disabled={submitting}
          />
          <span>მარაგშია</span>
        </label>

        {error && <p className="inline-error">{error}</p>}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'ინახება...' : 'პროდუქტის შენახვა'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('/')}
            disabled={submitting}
          >
            უკან დაბრუნება
          </button>
        </div>
      </form>
    </section>
  );
}
