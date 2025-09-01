import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Lấy danh sách sản phẩm từ backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5400/api/products", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Không thể lấy danh sách sản phẩm");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        alert(err.message);
      }
    };

    fetchProducts();
  }, [token]); // dependency token để eslint không cảnh báo

  // ✅ Thêm sản phẩm
  const handleAddProduct = () => {
    navigate("/admin/add-product");
  };

  // ✅ Sửa sản phẩm
  const handleEdit = (id) => {
    navigate(`/admin/add-product?id=${id}`);
  };

  // ✅ Xóa sản phẩm
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;

    try {
      const res = await fetch(`http://localhost:5400/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Xóa sản phẩm thất bại");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      alert("✅ Xóa sản phẩm thành công");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // ✅ Lọc sản phẩm theo tìm kiếm
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-products-container">
      <h2>📦 Quản lý sản phẩm</h2>

      {/* Ô tìm kiếm */}
      <input
        type="text"
        placeholder="🔍 Tìm sản phẩm..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {/* Nút thêm sản phẩm */}
      <button className="add-btn" onClick={handleAddProduct}>
        ➕ Thêm sản phẩm
      </button>

      {/* Bảng danh sách sản phẩm */}
      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá (VND)</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{Number(p.price).toLocaleString()}</td>
                  <td>
                    <button onClick={() => handleEdit(p.id)}>✏️ Sửa</button>
                    <button onClick={() => handleDelete(p.id)}>🗑 Xóa</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">❌ Không tìm thấy sản phẩm</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProducts;