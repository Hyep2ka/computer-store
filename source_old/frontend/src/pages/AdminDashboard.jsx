import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Lấy sản phẩm từ backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5400/api/products?limit=5", {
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
  }, [token]);

  return (
    <div className="dashboard-container">
      <h2>Dashboard Admin</h2>

      {/* Thanh menu */}
      <div className="admin-menu">
        <button onClick={() => navigate("/admin/products")}>Sản phẩm</button>
        <button onClick={() => navigate("/admin/orders")}>Đơn hàng</button>
        <button onClick={() => navigate("/admin/users")}>Người dùng</button>
        <button onClick={() => navigate("/admin/statistics")}>Thống kê</button>
      </div>

      {/* Sản phẩm mới thêm */}
      <h3>Sản phẩm mới thêm</h3>
      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên sản phẩm</th>
              <th>Giá (VND)</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{Number(p.price).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">❌ Không có sản phẩm nào</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;