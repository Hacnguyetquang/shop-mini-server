import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// GET /api/orders (Lấy danh sách đơn hàng)
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json({ ok: true, data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id (Chi tiết 1 đơn hàng kèm danh sách sản phẩm)
router.get('/:id', async (req, res, next) => {
  try {
    const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
    if (orders.length === 0) {
      return res.status(404).json({ ok: false, message: 'Không tìm thấy đơn hàng' });
    }

    const [items] = await pool.query(
      `SELECT oi.id, oi.product_id, p.name AS product_name, p.image_url, oi.quantity, oi.unit_price
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [req.params.id]
    );

    res.json({ ok: true, data: { ...orders[0], items } });
  } catch (err) {
    next(err);
  }
});

// POST /api/orders (Đặt hàng mới)
router.post('/', async (req, res, next) => {
  const conn = await pool.getConnection();
  try {
    const { customer_name, phone, address, items } = req.body;

    if (!customer_name || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok: false, message: 'Vui lòng nhập đầy đủ thông tin nhận hàng và giỏ hàng' });
    }

    await conn.beginTransaction();

    let total = 0;
    const verifiedItems = [];

    for (const item of items) {
      const [products] = await conn.query('SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE', [item.product_id]);
      if (products.length === 0) {
        throw Object.assign(new Error(`Sản phẩm ID=${item.product_id} không tồn tại`), { status: 400 });
      }

      const prod = products[0];
      const qty = Number(item.quantity);
      if (qty <= 0 || prod.stock < qty) {
        throw Object.assign(new Error(`Sản phẩm "${prod.name}" không đủ tồn kho (còn ${prod.stock})`), { status: 400 });
      }

      total += prod.price * qty;
      verifiedItems.push({ product_id: prod.id, quantity: qty, unit_price: prod.price });
    }

    const [orderResult] = await conn.query(
      'INSERT INTO orders (customer_name, phone, address, total) VALUES (?, ?, ?, ?)',
      [customer_name, phone, address, total]
    );
    const orderId = orderResult.insertId;

    for (const vItem of verifiedItems) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
        [orderId, vItem.product_id, vItem.quantity, vItem.unit_price]
      );
      await conn.query('UPDATE products SET stock = stock - ? WHERE id = ?', [vItem.quantity, vItem.product_id]);
    }

    await conn.commit();
    res.status(201).json({
      ok: true,
      message: 'Đặt hàng thành công',
      data: { order_id: orderId, total },
    });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

export default router;