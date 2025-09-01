import { Router } from "express";
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = Router();

// 📌 Đăng ký tài khoản
router.post("/register", async (req, res) => {
  const { email, password, role = "customer" } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Vui lòng nhập email và mật khẩu" });
  }

  try {
    // Kiểm tra email tồn tại chưa
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length > 0) {
      return res.status(400).json({ message: "Email đã tồn tại" });
    }

    // Mã hóa mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Lưu vào DB, thêm created_at
    const [result] = await db.query(
      "INSERT INTO users (email, password, role, created_at) VALUES (?, ?, ?, NOW())",
      [email, hashedPassword, role]
    );

    // Lấy user vừa tạo
    const [userRows] = await db.query(
      "SELECT id, email, role, created_at FROM users WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({ message: "Đăng ký thành công", user: userRows[0] });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.status(500).json({ message: "Lỗi server" });
  }
});

// 📌 Đăng nhập
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });
    }

    // Tạo JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "1h" }
    );

    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Lỗi server" });
  }
});

// 📌 API kiểm tra token (Profile)
router.get("/me", async (req, res) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "Chưa đăng nhập" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Thiếu token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const [rows] = await db.query(
      "SELECT id, email, role, created_at FROM users WHERE id = ?",
      [decoded.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Profile error:", err);
    return res.status(401).json({ message: "Token không hợp lệ" });
  }
});

export default router;