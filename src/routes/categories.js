import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

// GET /api/categories
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, name FROM categories ORDER BY id ASC');
    res.json({ ok: true, data: rows });
  } catch (err) {
    next(err);
  }
});

export default router;