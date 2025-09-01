import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import { signToken } from '../utils/jwt.js';

async function getUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

export async function register(req, res) {
  try {
    const { email, password, phone_number } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email và mật khẩu là bắt buộc' });

    const existing = await getUserByEmail(email);
    if (existing) return res.status(409).json({ message: 'Email đã tồn tại' });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      `INSERT INTO users (email, password, phone_number) VALUES (?, ?, ?)`,
      [email, hash, phone_number || null]
    );

    const user = { id: result.insertId, email, role: 'customer' };
    const token = signToken(user);
    return res.status(201).json({ user, token });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Thiếu email hoặc mật khẩu' });

    const user = await getUserByEmail(email);
    if (!user || !user.password) return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = signToken(payload);

    return res.json({ user: payload, token });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function me(req, res) {
  return res.json({ user: req.user });
}