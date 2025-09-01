import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PopupMessage from '../components/PopupMessage';
import CartService from '../services/CartService';
import '../styles/Cart.css';

function Cart() {
  const [productsData, setProductsData] = useState([]);
  const [popup, setPopup] = useState({ show: false, message: '', type: 'success' });

  // Observer để đồng bộ giỏ hàng
  useEffect(() => {
    const updateCart = async (cart) => {
      if (cart.length === 0) {
        setProductsData([]);
        return;
      }

      try {
        const responses = await Promise.all(
          cart.map(item => fetch(`http://localhost:5400/api/products/${item.id}`).then(res => res.json()))
        );

        const detailedProducts = responses.map((res, index) => ({
          ...res,
          quantity: cart[index].quantity
        }));

        setProductsData(detailedProducts);
      } catch (err) {
        console.error('Lỗi khi tải sản phẩm:', err);
      }
    };

    CartService.subscribe(updateCart);
    updateCart(CartService.getCart()); // khởi tạo lúc đầu

    return () => CartService.unsubscribe(updateCart);
  }, []);

  const handleRemove = (id) => {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const confirmDelete = window.confirm(`Bạn có muốn xóa sản phẩm "${product.name}" khỏi giỏ hàng không?`);
    if (!confirmDelete) return;

    CartService.removeFromCart(id);

    setPopup({ show: true, message: `Đã xóa "${product.name}" khỏi giỏ hàng!`, type: 'success' });
    setTimeout(() => setPopup({ ...popup, show: false }), 2000);
  };

  const total = productsData.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="page-wrapper">
      <Header 
        searchTerm=""
        setSearchTerm={() => {}}
        selectedCategory=""
        setSelectedCategory={() => {}}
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

      <PopupMessage show={popup.show} message={popup.message} type={popup.type} />

      <Footer />
    </div>
  );
}

export default Cart;