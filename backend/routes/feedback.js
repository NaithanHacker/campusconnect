import { Router } from 'express';
import { query, memoryStore, isDbConnected } from '../db.js';

const router = Router();

// GET all feedback
router.get('/', async (req, res) => {
  try {
    if (isDbConnected()) {
      const result = await query('SELECT * FROM feedback ORDER BY created_at DESC');
      return res.json({ success: true, source: 'postgresql', data: result.rows });
    }

    res.json({ success: true, source: 'memory', data: memoryStore.feedback });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST feedback
router.post('/', async (req, res) => {
  try {
    const { category, location, description, author_name, author_role, author_avatar, rating } = req.body;

    if (!category || !location || !description) {
      return res.status(400).json({ success: false, error: 'Category, location, and description are required.' });
    }

    if (isDbConnected()) {
      const insertRes = await query(`
        INSERT INTO feedback (category, location, description, author_name, author_role, author_avatar, rating, upvotes, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `, [
        category,
        location,
        description,
        author_name || 'Anonymous Student',
        author_role || 'Student',
        author_avatar || '',
        rating || 5,
        0,
        'Submitted'
      ]);

      return res.status(201).json({ success: true, source: 'postgresql', item: insertRes.rows[0] });
    }

    const newItem = {
      id: Date.now(),
      category,
      location,
      description,
      author_name: author_name || 'Anonymous Student',
      author_role: author_role || 'Student',
      author_avatar: author_avatar || '',
      rating: rating || 5,
      upvotes: 0,
      status: 'Submitted',
      created_at: new Date().toISOString()
    };

    memoryStore.feedback.unshift(newItem);
    res.status(201).json({ success: true, source: 'memory', item: newItem });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST upvote feedback
router.post('/:id/upvote', async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const result = await query('UPDATE feedback SET upvotes = upvotes + 1 WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Feedback not found.' });
      }
      return res.json({ success: true, item: result.rows[0] });
    }

    const fb = memoryStore.feedback.find(f => String(f.id) === String(id));
    if (!fb) return res.status(404).json({ success: false, error: 'Feedback not found.' });

    fb.upvotes = (fb.upvotes || 0) + 1;
    res.json({ success: true, item: fb });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
