import { Router } from 'express';
import { query, memoryStore, isDbConnected } from '../db.js';

const router = Router();

// GET all listings (with wishlist check if user_id is provided)
router.get('/', async (req, res) => {
  try {
    const { userId, category, type, search } = req.query;

    if (isDbConnected()) {
      let sql = 'SELECT * FROM listings WHERE 1=1';
      const params = [];

      if (category && category !== 'All') {
        params.push(category);
        sql += ` AND category = $${params.length}`;
      }

      if (type && type !== 'All') {
        params.push(type);
        sql += ` AND type = $${params.length}`;
      }

      if (search) {
        params.push(`%${search.toLowerCase()}%`);
        sql += ` AND (LOWER(title) LIKE $${params.length} OR LOWER(description) LIKE $${params.length} OR LOWER(location) LIKE $${params.length})`;
      }

      sql += ' ORDER BY created_at DESC';

      const result = await query(sql, params);
      let listings = result.rows;

      // Check wishlists if user is logged in
      let wishlistedIds = new Set();
      if (userId) {
        const wishRes = await query('SELECT listing_id FROM wishlists WHERE user_id = $1', [userId]);
        wishlistedIds = new Set(wishRes.rows.map(w => String(w.listing_id)));
      }

      const formatted = listings.map(l => ({
        ...l,
        price: Number(l.price),
        is_wishlisted: wishlistedIds.has(String(l.id))
      }));

      return res.json({ success: true, source: 'postgresql', data: formatted });
    }

    // Memory Store fallback
    let listings = [...memoryStore.listings];

    if (category && category !== 'All') {
      listings = listings.filter(l => l.category === category);
    }
    if (type && type !== 'All') {
      listings = listings.filter(l => l.type === type);
    }
    if (search) {
      const q = search.toLowerCase();
      listings = listings.filter(l =>
        l.title.toLowerCase().includes(q) ||
        (l.description && l.description.toLowerCase().includes(q)) ||
        l.location.toLowerCase().includes(q)
      );
    }

    const wishlistedIds = new Set(
      memoryStore.wishlists.filter(w => w.user_id === userId).map(w => String(w.listing_id))
    );

    const formatted = listings.map(l => ({
      ...l,
      is_wishlisted: wishlistedIds.has(String(l.id))
    }));

    res.json({ success: true, source: 'memory', data: formatted });
  } catch (err) {
    console.error('Listings fetch error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST new listing
router.post('/', async (req, res) => {
  try {
    const {
      title,
      price,
      original_price,
      category,
      condition,
      location,
      type,
      seller_name,
      seller_role,
      seller_avatar,
      seller_contact,
      seller_user_id,
      image_url,
      description,
      specs
    } = req.body;

    if (!title || price === undefined || !category || !location) {
      return res.status(400).json({ success: false, error: 'Title, price, category, and location are required.' });
    }

    if (isDbConnected()) {
      const insertRes = await query(`
        INSERT INTO listings (
          title, price, original_price, category, condition, location, type,
          seller_name, seller_role, seller_avatar, seller_contact, seller_user_id,
          image_url, description, specs, time_posted
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        RETURNING *
      `, [
        title,
        Number(price) || 0,
        original_price ? Number(original_price) : null,
        category,
        condition || 'Good',
        location,
        type || 'For Sale',
        seller_name || 'Verified Student',
        seller_role || 'Campus Student',
        seller_avatar || '',
        seller_contact || '',
        seller_user_id || '',
        image_url || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
        description || '',
        specs ? JSON.stringify(specs) : '{}',
        'Just now'
      ]);

      const item = insertRes.rows[0];
      return res.status(201).json({ success: true, source: 'postgresql', item });
    }

    // Memory Store
    const newItem = {
      id: Date.now(),
      title,
      price: Number(price) || 0,
      original_price: original_price ? Number(original_price) : null,
      category,
      condition: condition || 'Good',
      location,
      type: type || 'For Sale',
      seller_name: seller_name || 'Verified Student',
      seller_role: seller_role || 'Campus Student',
      seller_avatar: seller_avatar || '',
      seller_contact: seller_contact || '',
      seller_user_id: seller_user_id || '',
      image_url: image_url || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
      description: description || '',
      specs: specs || {},
      time_posted: 'Just now',
      is_sold: false,
      created_at: new Date().toISOString()
    };

    memoryStore.listings.unshift(newItem);
    res.status(201).json({ success: true, source: 'memory', item: newItem });
  } catch (err) {
    console.error('Create listing error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE listing
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      await query('DELETE FROM listings WHERE id = $1', [id]);
      await query('DELETE FROM wishlists WHERE listing_id = $1', [String(id)]);
      return res.json({ success: true, message: 'Listing deleted.' });
    }

    memoryStore.listings = memoryStore.listings.filter(l => String(l.id) !== String(id));
    memoryStore.wishlists = memoryStore.wishlists.filter(w => String(w.listing_id) !== String(id));
    res.json({ success: true, message: 'Listing deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Toggle wishlist
router.post('/:id/wishlist', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, error: 'User ID is required to bookmark an item.' });
    }

    if (isDbConnected()) {
      const existing = await query('SELECT id FROM wishlists WHERE user_id = $1 AND listing_id = $2', [userId, String(id)]);

      if (existing.rows.length > 0) {
        await query('DELETE FROM wishlists WHERE user_id = $1 AND listing_id = $2', [userId, String(id)]);
        return res.json({ success: true, wishlisted: false });
      } else {
        await query('INSERT INTO wishlists (user_id, listing_id) VALUES ($1, $2)', [userId, String(id)]);
        return res.json({ success: true, wishlisted: true });
      }
    }

    const idx = memoryStore.wishlists.findIndex(w => w.user_id === userId && String(w.listing_id) === String(id));
    if (idx >= 0) {
      memoryStore.wishlists.splice(idx, 1);
      res.json({ success: true, wishlisted: false });
    } else {
      memoryStore.wishlists.push({ user_id: userId, listing_id: String(id) });
      res.json({ success: true, wishlisted: true });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
