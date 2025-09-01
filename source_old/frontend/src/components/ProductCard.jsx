import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();
  const [addedMsg, setAddedMsg] = useState('');

  const handleAddToCart = () => {
    onAddToCart(product);
    setAddedMsg('Đã thêm vào giỏ');
    setTimeout(() => setAddedMsg(''), 1500);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <img
        src={product.image || '/no-image.png'} // fallback ảnh nếu không có
        alt={product.name}
        loading="lazy"
      />
      <h3>{product.name}</h3>
      <p>{Number(product.price).toLocaleString()} ₫</p>
      <button
        className="add-to-cart-home"
        onClick={(e) => {
          e.stopPropagation(); // tránh navigate khi click nút
          handleAddToCart();
        }}
      >
        Thêm vào giỏ
      </button>
      {addedMsg && <div className="add-cart-msg">{addedMsg}</div>}
    </div>
  );
}

export default ProductCard;