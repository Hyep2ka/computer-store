import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { UserContext } from "../contexts/UserContext";

// --- State Interface ---
class AuthState {
  renderForm(props) {}
  async handleSubmit(data, setMessage, navigate, userContext) {}
  getButtonText() { return ""; }
}

// --- Login State ---
class LoginState extends AuthState {
  renderForm({ email, setEmail, password, setPassword }) {
    return (
      <>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </>
    );
  }

  async handleSubmit({ email, password }, setMessage, navigate, { login }) {
    if (!email || !password) return setMessage("Vui lòng điền đầy đủ thông tin.");
    setMessage("");

    try {
      const res = await fetch("http://localhost:5400/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) setMessage(data.message || "Có lỗi xảy ra.");
      else {
        login(data.user, data.token); // Lưu user vào context

        setMessage("Đăng nhập thành công!");
        if (data.user?.role === "admin") navigate("/admin/dashboard");
        else navigate("/");
      }
    } catch (err) {
      console.error(err);
      setMessage("Không thể kết nối đến server.");
    }
  }

  getButtonText() {
    return "Đăng nhập";
  }
}

// --- Register State ---
class RegisterState extends AuthState {
  renderForm({ email, setEmail, password, setPassword, confirmPassword, setConfirmPassword }) {
    return (
      <>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Xác nhận mật khẩu"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </>
    );
  }

  async handleSubmit({ email, password, confirmPassword }, setMessage) {
    if (!email || !password || !confirmPassword)
      return setMessage("Vui lòng điền đầy đủ thông tin.");
    if (password !== confirmPassword) return setMessage("Mật khẩu không khớp.");
    if (password.length < 6) return setMessage("Mật khẩu phải có ít nhất 6 ký tự.");
    setMessage("");

    try {
      const res = await fetch("http://localhost:5400/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "customer" }),
      });
      const data = await res.json();
      if (!res.ok) setMessage(data.message || "Có lỗi xảy ra.");
      else setMessage("Đăng ký thành công! Vui lòng đăng nhập.");
    } catch (err) {
      console.error(err);
      setMessage("Không thể kết nối đến server.");
    }
  }

  getButtonText() {
    return "Đăng ký";
  }
}

// --- Auth Context ---
class AuthContext {
  constructor() {
    this.state = new LoginState();
  }

  setState(state) {
    this.state = state;
  }

  renderForm(props) {
    return this.state.renderForm(props);
  }

  handleSubmit(data, setMessage, navigate, userContext) {
    return this.state.handleSubmit(data, setMessage, navigate, userContext);
  }

  getButtonText() {
    return this.state.getButtonText();
  }
}

// --- React Component ---
function Auth() {
  const [authContext] = useState(new AuthContext());
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useContext(UserContext); // dùng context

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      await authContext.handleSubmit({ email, password }, setMessage, navigate, { login });
    } else {
      await authContext.handleSubmit({ email, password, confirmPassword }, setMessage, navigate);
    }

    setLoading(false);
  };

  const toggleState = () => {
    if (isLogin) authContext.setState(new RegisterState());
    else authContext.setState(new LoginState());
    setIsLogin(!isLogin);
    setMessage("");
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Đăng nhập" : "Đăng ký"} khách hàng</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        {authContext.renderForm({ email, setEmail, password, setPassword, confirmPassword, setConfirmPassword })}
        <button type="submit" disabled={loading}>
          {loading ? "Đang xử lý..." : authContext.getButtonText()}
        </button>
      </form>
      {message && <p className="auth-message">{message}</p>}
      <p className="auth-toggle">
        {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}{" "}
        <button type="button" onClick={toggleState}>
          {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
        </button>
      </p>
    </div>
  );
}

export default Auth;