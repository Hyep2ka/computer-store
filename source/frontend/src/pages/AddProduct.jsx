import React, { useEffect, useState } from 'react';
import '../styles/AddProduct.css';
import { useNavigate, useLocation } from 'react-router-dom';

function AddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    category: 'Asus',
  });
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  // Lấy productId từ query string
  const searchParams = new URLSearchParams(location.search);
  const productId = searchParams.get('id');

  // Nếu sửa, fetch dữ liệu sản phẩm từ backend
  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5400/api/products/${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Không thể lấy dữ liệu sản phẩm');
        const data = await res.json();
        setFormData({
          name: data.name || '',
          description: data.description || '',
          price: data.price || '',
          imageUrl: data.imageUrl || '',
          category: data.category || 'Asus',
        });
      } catch (err) {
        console.error(err);
        alert(err.message);
      }
    };

    fetchProduct();
  }, [productId, token]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = productId
        ? `http://localhost:5400/api/products/${productId}`
        : 'http://localhost:5400/api/products';
      const method = productId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Lưu sản phẩm thất bại');
      }

      alert(`✅ Sản phẩm ${productId ? 'cập nhật' : 'thêm'} thành công!`);
      navigate('/admin/products');
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="add-product-container">
      <h2>{productId ? '✏️ Sửa sản phẩm' : '➕ Thêm sản phẩm mới'}</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          type="text"
          name="name"
          placeholder="Tên sản phẩm"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Mô tả sản phẩm"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Giá (VND)"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="imageUrl"
          placeholder="Ảnh URL"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Asus">Asus</option>
          <option value="Dell">Dell</option>
          <option value="Apple">Apple</option>
        </select>

        <button type="submit">{productId ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}</button>
      </form>
    </div>
  );
}

export default AddProduct;