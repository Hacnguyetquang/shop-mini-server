import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// GET /api/categories
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT DISTINCT name FROM categories ORDER BY name ASC');
    res.json({ ok: true, data: rows.map((row) => row.name) });
  } catch (err) {
    next(err);
  }
});

export default router;