import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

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
          e.stopPropagation(); 
          if (onAddToCart) {
            onAddToCart(product); 
          }
        }}
      >
        Thêm vào giỏ
      </button>
    </div>
  );
}

export default ProductCard;