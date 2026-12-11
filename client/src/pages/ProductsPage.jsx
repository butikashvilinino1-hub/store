import { useCallback, useEffect, useState } from 'react';
import { deleteProduct, getProducts, updateProduct } from '../api/productsApi';
import ProductCard from '../components/ProductCard';

export default function ProductsPage({ onNavigate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'პროდუქტების ჩატვირთვა ვერ მოხერხდა'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const data = await getProducts();
        if (active) {
          setProducts(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || 'პროდუქტების ჩატვირთვა ვერ მოხერხდა'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  async function handleUpdate(id, updatedFields) {
    const updated = await updateProduct(id, updatedFields);
    setProducts((prev) => prev.map((item) => (item._id === id ? updated : item)));
  }

  async function handleDelete(id) {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((item) => item._id !== id));
  }

  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = normalizedSearch
    ? products.filter((item) =>
        item.name.toLowerCase().includes(normalizedSearch)
      )
    : products;

  return (
    <section className="page">
      <div className="page-header">
        <h2>პროდუქტების სია</h2>
        <div className="search-bar">
          <input
            type="search"
            className="search-input"
            placeholder="ძიება სახელით..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="პროდუქტის ძიება სახელით"
          />
        </div>
      </div>

      {loading && <div className="state-box">იტვირთება პროდუქტები...</div>}

      {!loading && error && (
        <div className="state-box state-box--error">
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={fetchProducts}
          >
            ხელახლა ცდა
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="state-box">
          <p>პროდუქტები ჯერ არ არის დამატებული.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('/add')}
          >
            დაამატე პირველი პროდუქტი
          </button>
        </div>
      )}

      {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
        <div className="state-box">
          <p>"{search}"-ით პროდუქტი ვერ მოიძებნა.</p>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
