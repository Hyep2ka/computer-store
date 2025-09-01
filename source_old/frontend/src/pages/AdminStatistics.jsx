import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/AdminStatistics.css";

function AdminStatistics() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  // ✅ Demo dữ liệu
  useEffect(() => {
    const demoProducts = [
      { id: 1, name: "Laptop Asus", price: 15990000, stock: 12 },
      { id: 2, name: "MacBook Air M1", price: 21990000, stock: 5 },
      { id: 3, name: "Dell Inspiron", price: 13990000, stock: 8 },
    ];

    const demoOrders = [
      { id: 1, total: 15990000, month: "01" },
      { id: 2, total: 21990000, month: "01" },
      { id: 3, total: 13990000, month: "02" },
      { id: 4, total: 15990000, month: "02" },
      { id: 5, total: 21990000, month: "03" },
    ];

    const demoUsers = [
      { id: 1, name: "Nguyễn Văn A" },
      { id: 2, name: "Trần Thị B" },
      { id: 3, name: "Lê Văn C" },
    ];

    setProducts(demoProducts);
    setOrders(demoOrders);
    setUsers(demoUsers);
  }, []);

  // ✅ Tính toán thống kê
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  // ✅ Chuẩn bị dữ liệu cho biểu đồ
  const revenueByMonth = [
    { month: "01", revenue: orders.filter(o => o.month === "01").reduce((s, o) => s + o.total, 0) },
    { month: "02", revenue: orders.filter(o => o.month === "02").reduce((s, o) => s + o.total, 0) },
    { month: "03", revenue: orders.filter(o => o.month === "03").reduce((s, o) => s + o.total, 0) },
  ];

  return (
    <div className="statistics-container">
      <h2>📈 Thống kê hệ thống</h2>

      {/* Menu điều hướng */}
      <div className="admin-menu">
        <button onClick={() => navigate("/admin/products")}>📦 Sản phẩm</button>
        <button onClick={() => navigate("/admin/orders")}>🛒 Đơn hàng</button>
        <button onClick={() => navigate("/admin/users")}>👤 Người dùng</button>
        <button onClick={() => navigate("/admin/statistics")}>📊 Thống kê</button>
      </div>

      {/* Các số liệu tổng quan */}
      <div className="stats">
        <div className="stat-card">📦 {products.length} sản phẩm ({totalStock} trong kho)</div>
        <div className="stat-card">🛒 {totalOrders} đơn hàng</div>
        <div className="stat-card">👤 {totalUsers} người dùng</div>
        <div className="stat-card">💰 {totalRevenue.toLocaleString()} VND</div>
      </div>

      {/* Biểu đồ doanh thu */}
      <h3>💹 Doanh thu theo tháng</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByMonth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AdminStatistics;