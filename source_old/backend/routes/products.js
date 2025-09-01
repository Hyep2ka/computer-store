import { Router } from "express";
import pool from "../config/db.js"; // kết nối DB (db.js nên export pool)

const router = Router();

// ✅ GET tất cả sản phẩm (kèm tên danh mục)
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi lấy sản phẩm" });
  }
});

// ✅ GET chi tiết sản phẩm + nhiều ảnh
router.get("/:id", async (req, res) => {
  const productId = req.params.id;
  try {
    const [productRows] = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = ?`,
      [productId]
    );

    if (productRows.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    const product = productRows[0];

    const [imageRows] = await pool.query(
      "SELECT image_url FROM product_images WHERE product_id = ?",
      [productId]
    );

    product.images = imageRows.map((row) => row.image_url);

    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi server" });
  }
});

// ✅ POST thêm sản phẩm mới
router.post("/", async (req, res) => {
  const { name, description, price, image, category_id } = req.body;

  try {
    const [result] = await pool.query(
      `INSERT INTO products (name, description, price, image, category_id)
       VALUES (?, ?, ?, ?, ?)`,
      [name, description, price, image, category_id]
    );

    res.status(201).json({
      message: "Thêm sản phẩm thành công!",
      productId: result.insertId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi thêm sản phẩm" });
  }
});

export default router; // 👈 Quan trọng: default export