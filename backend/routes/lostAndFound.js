import { Router } from 'express';
import { query, memoryStore, isDbConnected } from '../db.js';

const router = Router();

// GET all Lost & Found items
router.get('/', async (req, res) => {
  try {
    const { type, category, search } = req.query;

    if (isDbConnected()) {
      let sql = 'SELECT * FROM lost_and_found WHERE 1=1';
      const params = [];

      if (type && type !== 'All') {
        params.push(type);
        sql += ` AND type = $${params.length}`;
      }

      if (category && category !== 'All') {
        params.push(category);
        sql += ` AND category = $${params.length}`;
      }

      if (search) {
        params.push(`%${search.toLowerCase()}%`);
        sql += ` AND (LOWER(title) LIKE $${params.length} OR LOWER(description) LIKE $${params.length} OR LOWER(location) LIKE $${params.length})`;
      }

      sql += ' ORDER BY created_at DESC';

      const result = await query(sql, params);
      return res.json({ success: true, source: 'postgresql', data: result.rows });
    }

    let items = [...memoryStore.lostAndFound];
    if (type && type !== 'All') {
      items = items.filter(i => i.type === type);
    }
    if (category && category !== 'All') {
      items = items.filter(i => i.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(i =>
        i.title.toLowerCase().includes(q) ||
        (i.description && i.description.toLowerCase().includes(q)) ||
        i.location.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, source: 'memory', data: items });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST new notice
router.post('/', async (req, res) => {
  try {
    const {
      title,
      category,
      type,
      location,
      date,
      contact,
      creator_name,
      creator_id,
      image,
      image_url,
      description
    } = req.body;

    if (!title || !category || !type || !location || !contact) {
      return res.status(400).json({ success: false, error: 'Title, category, type, location, and contact are required.' });
    }

    const img = image_url || image || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80';

    if (isDbConnected()) {
      const insertRes = await query(`
        INSERT INTO lost_and_found (
          title, category, type, location, date, status, contact,
          creator_name, creator_id, image, image_url, description, time_posted
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
        RETURNING *
      `, [
        title,
        category,
        type,
        location,
        date || 'Recently',
        'Open',
        contact,
        creator_name || 'Anonymous Student',
        creator_id || '',
        img,
        img,
        description || '',
        'Just now'
      ]);

      return res.status(201).json({ success: true, source: 'postgresql', item: insertRes.rows[0] });
    }

    const newItem = {
      id: Date.now(),
      title,
      category,
      type,
      location,
      date: date || 'Recently',
      status: 'Open',
      contact,
      creator_name: creator_name || 'Anonymous Student',
      creator_id: creator_id || '',
      image: img,
      image_url: img,
      description: description || '',
      time_posted: 'Just now',
      created_at: new Date().toISOString()
    };

    memoryStore.lostAndFound.unshift(newItem);
    res.status(201).json({ success: true, source: 'memory', item: newItem });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PATCH status (e.g. Claimed / Resolved)
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required.' });
    }

    if (isDbConnected()) {
      const updateRes = await query('UPDATE lost_and_found SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
      if (updateRes.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Notice not found.' });
      }
      return res.json({ success: true, item: updateRes.rows[0] });
    }

    const item = memoryStore.lostAndFound.find(i => String(i.id) === String(id));
    if (!item) return res.status(404).json({ success: false, error: 'Notice not found.' });

    item.status = status;
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
