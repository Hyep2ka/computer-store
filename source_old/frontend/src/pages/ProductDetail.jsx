import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [mainImage, setMainImage] = useState('');
  const [imageList, setImageList] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5400/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Sản phẩm không tồn tại');
        return res.json();
      })
      .then(data => {
        setProduct(data);

        // Gộp ảnh chính và danh sách ảnh phụ, loại bỏ ảnh trùng lặp hoặc null
        const allImages = [data.image, ...(data.images || [])]
          .filter((img, index, self) => img && self.indexOf(img) === index);

        setImageList(allImages);
        setMainImage(allImages[0] || '');
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
  }, []);

  const handleAddToCart = () => {
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: product.id, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    const newCount = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(newCount);

    setMessage(`Đã thêm "${product.name}" vào giỏ hàng!`);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  if (loading) {
    return (
      <>
        <Header cartCount={cartCount} />
        <div className="product-detail">
          <p>Đang tải sản phẩm...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header cartCount={cartCount} />
        <div className="product-detail">
          <p>Không tìm thấy sản phẩm</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      {showPopup && <div className="popup-message">{message}</div>}
      <Header cartCount={cartCount} />

      <div className="product-detail">
        <div className="breadcrumb">
          <span onClick={() => navigate('/')}>Trang chủ</span> / <span className="current">{product.name}</span>
        </div>

        <div className="image-gallery">
          <div className="image-section">
            <img
              src={mainImage}
              alt={product.name}
              className="main-image"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
            />

            <div className="thumbnail-container">
              {imageList.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Ảnh ${idx + 1}`}
                  onClick={() => setMainImage(img)}
                  className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/36'; }}
                />
              ))}
            </div>
          </div>

          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="price">{Number(product.price).toLocaleString()} ₫</p>
            <p><strong>Danh mục:</strong> {product.category}</p>
            <p className="description">{product.description}</p>

            <button
              className="add-to-cart-button"
              onClick={handleAddToCart}
            >
              🛒 Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetail;