// backend/controllers/productController.js
const db = require('../config/db');

exports.getProducts = async (req, res) => {
  const { search = '', category = '' } = req.query;
  let query = `
    SELECT 
      p.*, 
      c.name AS category_name 
    FROM products p 
    LEFT JOIN categories c ON p.category_id = c.id 
    WHERE 1=1
  `;
  const params = [];

  if (search) {
    query += ' AND p.name LIKE ?';
    params.push(`%${search}%`);
  }

  if (category) {
    query += ' AND c.name = ?';
    params.push(category);
  }

  try {
    const [results] = await db.execute(query, params);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi truy vấn sản phẩm' });
  }
};