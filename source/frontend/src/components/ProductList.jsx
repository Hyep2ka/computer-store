import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";
import ProductFilterContext from "../strategies/ProductFilterContext";
import { CategoryFilter, SearchFilter } from "../strategies/filterStrategies";

function ProductList({ products, searchTerm, selectedCategory, onAddToCart }) {
  const [filtered, setFiltered] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!products || products.length === 0) {
      setFiltered([]);
      return;
    }

    let context = new ProductFilterContext(CategoryFilter);
    let result = context.filter(products, selectedCategory);

    context.setStrategy(SearchFilter);
    result = context.filter(result, searchTerm);

    setFiltered(result);
  }, [products, searchTerm, selectedCategory]);

  // Tạo danh sách danh mục từ sản phẩm đã lọc
  const categories = [
    ...new Set(filtered.map((p) => p.category_name).filter((cat) => cat))
  ];

  return (
    <div className="product-list">
      {categories.map((cat) => {
        if (!cat) return null; 

        const categoryProducts = filtered.filter(
          (p) => p.category_name === cat
        );
        if (categoryProducts.length === 0) return null;

        const displayProducts = categoryProducts.slice(0, 5);

        return (
          <div
            key={cat}
            className={`category-section ${cat.toLowerCase()}`}
          >
            <div className="category-header">
              <h2 className="category-title">{cat}</h2>
              {categoryProducts.length > 5 && (
                <button
                  className="view-all-button"
                  onClick={() =>
                    navigate(`/category/${encodeURIComponent(cat.toLowerCase())}`)
                  }
                >
                  Xem tất cả →
                </button>
              )}
            </div>

            <div className="product-grid">
              {displayProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProductList;