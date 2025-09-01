import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Auth() {
  const [isLogin, setIsLogin] = useState(true); // true = login, false = register
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Validate cơ bản
    if (!email || !password || (!isLogin && !confirmPassword)) {
      return setMessage("Vui lòng điền đầy đủ thông tin.");
    }
    if (!email.includes("@")) {
      return setMessage("Email không hợp lệ.");
    }
    if (!isLogin && password !== confirmPassword) {
      return setMessage("Mật khẩu không khớp.");
    }
    if (!isLogin && password.length < 6) {
      return setMessage("Mật khẩu phải có ít nhất 6 ký tự.");
    }

    setLoading(true);

    try {
      const url = isLogin
        ? "http://localhost:5400/api/auth/login"
        : "http://localhost:5400/api/auth/register";

      // Chỉ gửi email + password + role (nếu register)
      const body = isLogin
        ? { email, password }
        : { email, password, role: "customer" };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Có lỗi xảy ra.");
      } else {
        if (isLogin) {
          // Lưu token, role, email vào localStorage
          localStorage.setItem("token", data.token);
          localStorage.setItem("role", data.user?.role || "customer");
          localStorage.setItem("email", data.user?.email || email);

          setMessage("Đăng nhập thành công!");
          // Nếu là admin, redirect dashboard
          if (data.user?.role === "admin") {
            navigate("/admin/dashboard");
          } else {
            navigate("/");
          }
        } else {
          setMessage("Đăng ký thành công! Vui lòng đăng nhập.");
          setIsLogin(true); // chuyển sang form login
        }
      }
    } catch (err) {
      console.error(err);
      setMessage("Không thể kết nối đến server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Đăng nhập" : "Đăng ký"} khách hàng</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isLogin && (
          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            value={confirmPassword}
            required
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký"}
        </button>
      </form>

      {message && <p className="auth-message">{message}</p>}

      <p className="auth-toggle">
        {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
        <button type="button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
        </button>
      </p>
    </div>
  );
}

export default Auth;