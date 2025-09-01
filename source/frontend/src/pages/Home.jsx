import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import useProducts from '../hooks/useProduct';
import PopupDecorator from '../components/PopupDecorator';
import ProductList from '../components/ProductList';
import CartService from '../services/CartService'; // import CartService
import '../styles/Home.css';

function Home({ searchTerm = '', setSearchTerm, selectedCategory = '', setSelectedCategory }) {
  const { products } = useProducts();
  const [cartCount, setCartCount] = useState(0);
  const [popup, setPopup] = useState({ show: false, message: '', type: 'success' });

  // Đăng ký observer để cập nhật cartCount
  useEffect(() => {
    const updateCartCount = (cart) => {
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    CartService.subscribe(updateCartCount);

    // Khởi tạo count ngay lần đầu
    updateCartCount(CartService.getCart());

    return () => {
      CartService.unsubscribe(updateCartCount);
    };
  }, []);

  // Thêm vào giỏ hàng
  const handleAddToCart = (product) => {
    CartService.addToCart(product);

    // Hiện popup bằng Decorator
    setPopup({
      show: true,
      message: `Đã thêm "${product.name}" vào giỏ hàng!`,
      type: 'success'
    });

    setTimeout(() => setPopup({ show: false, message: '', type: 'success' }), 3000);
  };

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartCount={cartCount}
      />

      <PopupDecorator
        show={popup.show}
        message={popup.message}
        type={popup.type}
        onClose={() => setPopup({ show: false, message: '', type: 'success' })}
      />

      <div className="home-container">
        <ProductList
          products={products}
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          onAddToCart={handleAddToCart}
        />
      </div>

      <Footer />
    </>
  );
}

export default Home;