import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5400/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Không thể lấy danh sách đơn hàng");
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error(err);
        alert(err.message);
      }
    };

    fetchOrders();
  }, [token]);

  return (
    <div className="orders-container">
      <h2>🛒 Quản lý đơn hàng</h2>

      <div className="admin-menu">
        <button onClick={() => navigate("/admin/products")}>📦 Sản phẩm</button>
        <button onClick={() => navigate("/admin/orders")}>🛒 Đơn hàng</button>
        <button onClick={() => navigate("/admin/users")}>👤 Người dùng</button>
        <button onClick={() => navigate("/admin/statistics")}>📊 Thống kê</button>
      </div>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Mã đơn</th>
            <th>Khách hàng</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Ghi chú</th>
            <th>Ngày tạo</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.user?.fullName || "Khách lẻ"}</td>
                <td>{Number(o.total || 0).toLocaleString()} VND</td>
                <td>{o.status || "Chưa cập nhật"}</td>
                <td>{o.note || ""}</td>
                <td>{new Date(o.created_at).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">❌ Không có đơn hàng nào</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;