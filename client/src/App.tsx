import { useState } from 'react';
import Navbar from './components/Navbar';
import ProductsPage from './pages/ProductsPage';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
      />

      <main className="container main-content">
        <ProductsPage
          searchQuery={searchQuery}
          onAddToCart={() => setCartCount(prev => prev + 1)}
        />
      </main>
    </div>
  );
}

export default App;
