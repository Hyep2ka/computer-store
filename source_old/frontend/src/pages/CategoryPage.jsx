// src/pages/CategoryPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

function CategoryPage({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  const { name } = useParams();
  const [products, setProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [message, setMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5400/api/products`)
      .then(res => {
        const allProducts = res.data;
        const filtered = allProducts.filter(p =>
          (p.category_name || '').toLowerCase() === (name || '').toLowerCase()
        );
        setProducts(filtered);
      })
      .catch(err => console.error(err));
  }, [name]);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => window.removeEventListener('cartUpdated', updateCartCount);
  }, []);

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: product.id, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));

    setMessage(`Đã thêm "${product.name}" vào giỏ hàng!`);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  const filteredProducts = products.filter(product =>
    (product.name || '').toLowerCase().includes((searchTerm || '').toLowerCase())
  );

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartCount}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {showPopup && <div className="popup-message">{message}</div>}

      <div className="home-container">
        <h2 className="home-title">{name}</h2>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}

          {filteredProducts.length === 0 && (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
              Không tìm thấy sản phẩm phù hợp.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default CategoryPage;