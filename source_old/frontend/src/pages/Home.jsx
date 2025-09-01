import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import useProducts from '../hooks/useProduct';
import '../styles/Home.css';
import { useNavigate } from 'react-router-dom';

function Home({ searchTerm = '', setSearchTerm, selectedCategory = '', setSelectedCategory }) {
  const { products } = useProducts();
  const [cartCount, setCartCount] = useState(0);
  const [message, setMessage] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  // Cập nhật số lượng giỏ hàng
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  // Thêm vào giỏ hàng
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

  // Lọc sản phẩm theo tên tìm kiếm
  const searchFilteredProducts = products.filter(product =>
    (product.name || '').toLowerCase().includes((searchTerm || '').toLowerCase())
  );

  // Tạo danh sách danh mục từ tất cả sản phẩm
  const categories = [...new Set(products.map(p => p.category_name).filter(Boolean))];

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartCount={cartCount}
      />

      {showPopup && (
        <div className="popup-message">
          {message}
        </div>
      )}

      <div className="home-container">
        {categories.map(cat => {
          const categoryProducts = searchFilteredProducts.filter(p => p.category_name === cat);
          if (categoryProducts.length === 0) return null;

          const displayProducts = categoryProducts.slice(0, 5);

          return (
            <div key={cat} className={`category-section ${cat?.toLowerCase?.() || ''}`}>
              <div className="category-header">
                <h2 className="category-title">{cat}</h2>
                {categoryProducts.length > 5 && (
                  <button
                    className="view-all-button"
                    onClick={() => navigate(`/category/${cat.toLowerCase()}`)}
                  >
                    Xem tất cả →
                  </button>
                )}
              </div>

              <div className="product-grid">
                {displayProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <Footer />
    </>
  );
}

export default Home;