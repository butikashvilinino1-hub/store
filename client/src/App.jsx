import { useEffect, useState } from 'react';
import AddProductPage from './pages/AddProductPage';
import ProductsPage from './pages/ProductsPage';
import './App.css';

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    function handlePopState() {
      setPath(window.location.pathname || '/');
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigate(nextPath) {
    if (nextPath === path) return;
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  }

  function handleLinkClick(e, nextPath) {
    e.preventDefault();
    navigate(nextPath);
  }

  const isAddPage = path === '/add';

  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar__inner">
          <a
            href="/"
            className="navbar__brand"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            Store
          </a>

          <nav className="navbar__links">
            <a
              href="/"
              className={`nav-link ${!isAddPage ? 'nav-link--active' : ''}`}
              onClick={(e) => handleLinkClick(e, '/')}
            >
              პროდუქტები
            </a>
            <a
              href="/add"
              className={`nav-link ${isAddPage ? 'nav-link--active' : ''}`}
              onClick={(e) => handleLinkClick(e, '/add')}
            >
              + დამატება
            </a>
          </nav>
        </div>
      </header>

      <main className="container">
        {isAddPage ? (
          <AddProductPage onNavigate={navigate} />
        ) : (
          <ProductsPage onNavigate={navigate} />
        )}
      </main>
    </div>
  );
}
