import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';

function SectionProductRow({ title, products, redirectTo }) {
  const navigate = useNavigate();
  const maxVisible = 5;
  const visibleProducts = products.slice(0, maxVisible);

  return (
    <div className="section-product-row">
      <div className="section-header">
        <h2>{title}</h2>
        {products.length > maxVisible && (
          <button className="see-all-button" onClick={() => navigate(redirectTo)}>
            Xem tất cả →
          </button>
        )}
      </div>

      <div className="product-row">
        {visibleProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default SectionProductRow;