import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [productsData, setProductsData] = useState([]);

  // Load cart từ localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);

    const fetchProductDetails = async () => {
      try {
        const promises = storedCart.map(item =>
          axios.get(`http://localhost:5400/api/products/${item.id}`)
        );
        const responses = await Promise.all(promises);
        const detailedProducts = responses.map((res, index) => ({
          ...res.data,
          quantity: storedCart[index].quantity
        }));
        setProductsData(detailedProducts);
      } catch (error) {
        console.error('Lỗi khi tải sản phẩm:', error);
      }
    };

    if (storedCart.length > 0) fetchProductDetails();
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    setProductsData(productsData.filter(item => item.id !== id));
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const total = productsData.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="page-wrapper">
      <Header 
      searchTerm=""
  setSearchTerm={() => {}}
  selectedCategory=""
  setSelectedCategory={() => {}}
  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
  />

      <div className="page-content">
        <div className="cart-container">
          <h2>🛒 Giỏ hàng của bạn</h2>

          {productsData.length === 0 ? (
            <p>Chưa có sản phẩm nào trong giỏ hàng.</p>
          ) : (
            <div className="cart-list">
              {productsData.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>Giá: {item.price.toLocaleString()} VND</p>
                    <p>Số lượng: {item.quantity}</p>
                    <button onClick={() => handleRemove(item.id)}>❌ Xóa</button>
                  </div>
                </div>
              ))}
              <div className="cart-total">
                <h3>Tổng cộng: {total.toLocaleString()} VND</h3>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Cart;