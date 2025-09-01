import React, { useState } from 'react';
import '../styles/Register.css';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      setMessage('Vui lòng điền đầy đủ thông tin.');
    } else if (!email.includes('@')) {
      setMessage('Email không hợp lệ.');
    } else if (password !== confirmPassword) {
      setMessage('Mật khẩu không khớp.');
    } else if (password.length < 6) {
      setMessage('Mật khẩu phải có ít nhất 6 ký tự.');
    } else {
      setMessage('Đăng ký thành công (giả lập)!');
      // Sau này gọi API và chuyển hướng
    }
  };

  return (
    <div className="register-container">
      <h2>Đăng ký khách hàng</h2>
      <form className="register-form" onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Họ và tên"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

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

        <button type="submit">Đăng ký</button>
      </form>

      {message && <p className="register-message">{message}</p>}
    </div>
  );
}

export default Register;