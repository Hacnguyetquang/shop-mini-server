import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// GET /api/products?category_id=1&search=ao
router.get('/', async (req, res, next) => {
  try {
    const { category_id, search } = req.query;
    let sql = `
      SELECT p.id, p.name, p.price, p.image_url, p.description, p.stock, p.category_id, c.name AS category_name, p.created_at
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category_id) {
      sql += ' AND p.category_id = ?';
      params.push(Number(category_id));
    }

    if (search && search.trim() !== '') {
      sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const keyword = `%${search.trim()}%`;
      params.push(keyword, keyword);
    }

    sql += ' ORDER BY p.id ASC';

    const [rows] = await pool.query(sql, params);
    res.json({ ok: true, total: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, c.name AS category_name 
       FROM products p 
       JOIN categories c ON p.category_id = c.id 
       WHERE p.id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ ok: false, message: 'Không tìm thấy sản phẩm' });
    }

    res.json({ ok: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// POST /api/products (Thêm sản phẩm mới)
router.post('/', async (req, res, next) => {
  try {
    const { name, price, image_url, description, stock = 0, category_id } = req.body;

    if (!name || price == null || !category_id) {
      return res.status(400).json({ ok: false, message: 'Thiếu thông tin bắt buộc: name, price, category_id' });
    }

    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ ok: false, message: 'Giá sản phẩm (price) không được âm' });
    }

    const [result] = await pool.query(
      `INSERT INTO products (name, price, image_url, description, stock, category_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, Number(price), image_url || null, description || '', Number(stock), Number(category_id)]
    );

    res.status(201).json({
      ok: true,
      message: 'Thêm sản phẩm thành công',
      data: { id: result.insertId, name, price, image_url, description, stock, category_id },
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id (Cập nhật sản phẩm)
router.put('/:id', async (req, res, next) => {
  try {
    const { name, price, image_url, description, stock, category_id } = req.body;

    if (!name || price == null || !category_id) {
      return res.status(400).json({ ok: false, message: 'Thiếu thông tin bắt buộc: name, price, category_id' });
    }

    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ ok: false, message: 'Giá sản phẩm (price) không được âm' });
    }

    const [result] = await pool.query(
      `UPDATE products 
       SET name = ?, price = ?, image_url = ?, description = ?, stock = ?, category_id = ?
       WHERE id = ?`,
      [name, Number(price), image_url || null, description || '', Number(stock), Number(category_id), req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: 'Không tìm thấy sản phẩm để cập nhật' });
    }

    res.json({ ok: true, message: 'Cập nhật sản phẩm thành công' });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/products/:id/stock (Cập nhật số lượng tồn kho)
router.patch('/:id/stock', async (req, res, next) => {
  try {
    const { stock } = req.body;

    if (typeof stock !== 'number' || Number.isNaN(stock) || stock < 0) {
      return res.status(400).json({ ok: false, message: 'Số lượng tồn kho (stock) phải là số không âm' });
    }

    const [result] = await pool.query('UPDATE products SET stock = ? WHERE id = ?', [stock, req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: 'Không tìm thấy sản phẩm' });
    }

    res.json({ ok: true, message: 'Cập nhật tồn kho thành công', data: { id: Number(req.params.id), stock } });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id (Xóa sản phẩm)
router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: 'Không tìm thấy sản phẩm để xóa' });
    }

    res.json({ ok: true, message: 'Đã xóa sản phẩm' });
  } catch (err) {
    next(err);
  }
});

export default router;