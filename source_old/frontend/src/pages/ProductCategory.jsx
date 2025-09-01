// src/pages/ProductCategory.js
import { useMemo } from 'react';
import { useParams } from 'react-router-dom'; // phòng khi gọi không truyền prop
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProduct';
import Header from '../components/Header';
import Footer from '../components/Footer';

/**
 * Ưu tiên prop `category` nếu được truyền.
 * Nếu không, sẽ lấy từ URL param (:name).
 * Backend trả về p.category_name (JOIN từ categories).
 */
function ProductCategory({ category: categoryProp }) {
  const params = useParams();
  const category = categoryProp ?? params.name ?? '';

  const { products, loading, error } = useProducts();

  // Chuẩn hóa chuỗi so sánh (không phân biệt hoa/thường, bỏ khoảng trắng dư)
  const normalize = (str) =>
    (str || '').trim().toLowerCase();

  const filtered = useMemo(() => {
    const cat = normalize(category);
    if (!cat) return products || [];
    return (products || []).filter(
      (p) => normalize(p.category_name) === cat
    );
  }, [products, category]);

  return (
    <>
      <Header />

      <div className="category-page">
        <h2 style={{ padding: '20px' }}>
          Danh sách sản phẩm: {category || 'Tất cả'}
        </h2>

        {loading && <p style={{ padding: '20px' }}>Đang tải sản phẩm...</p>}
        {error && <p style={{ padding: '20px', color: 'red' }}>Lỗi tải sản phẩm.</p>}

        {!loading && !error && filtered.length === 0 && (
          <p style={{ padding: '20px' }}>Không có sản phẩm thuộc danh mục này.</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              padding: '20px',
            }}
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default ProductCategory;