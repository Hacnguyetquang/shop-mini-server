import express from 'express';
import cors from 'cors';
import pool from './config/db.js';
import categoriesRouter from './routes/categories.js';
import productsRouter from './routes/products.js';
import ordersRouter from './routes/orders.js';

const app = express();

// 1. Middleware cơ bản
app.use(cors());
app.use(express.json());

// 2. Route kiểm tra server & kết nối MySQL
app.get('/api/health', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS db_connected');
    res.json({
      ok: true,
      message: 'ShopMini API server & MySQL connected!',
      db: rows[0],
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

// 3. Gắn các nhóm API chính
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

// 4. Middleware xử lý lỗi 404
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: `Không tìm thấy đường dẫn: ${req.method} ${req.originalUrl}`,
  });
});

// 5. Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  console.error('Lỗi server:', err);
  res.status(err.status || 500).json({
    ok: false,
    message: err.message || 'Lỗi máy chủ nội bộ (Internal Server Error)',
  });
});

export default app;