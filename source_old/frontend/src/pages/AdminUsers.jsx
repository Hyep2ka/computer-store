import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminUsers.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Lấy danh sách người dùng từ backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5400/api/users", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Không thể lấy danh sách người dùng");
        }

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
        alert(err.message);
      }
    };

    fetchUsers();
  }, [token]);

  return (
    <div className="users-container">
      <h2>👤 Quản lý người dùng</h2>

      {/* Menu admin */}
      <div className="admin-menu">
        <button onClick={() => navigate("/admin/products")}>📦 Sản phẩm</button>
        <button onClick={() => navigate("/admin/orders")}>🛒 Đơn hàng</button>
        <button onClick={() => navigate("/admin/users")}>👤 Người dùng</button>
        <button onClick={() => navigate("/admin/statistics")}>📊 Thống kê</button>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th>Mã người dùng</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Vai trò</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.fullName || u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">❌ Không có người dùng nào</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminUsers;