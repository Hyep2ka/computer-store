import express from "express";
import jwt from "jsonwebtoken";
import db from "../config/db.js"; // kết nối MySQL, phải export theo ES Modules

const router = express.Router();

// Middleware xác thực token
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET || "your_secret_key", (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// GET /api/users
router.get("/", authenticateToken, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, fullName, email, role FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lấy danh sách người dùng thất bại" });
  }
});

export default router;