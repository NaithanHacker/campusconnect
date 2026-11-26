import { Router } from 'express';
import { query, memoryStore, isDbConnected } from '../db.js';

const router = Router();

// GET messages for a thread
router.get('/messages/:threadId', async (req, res) => {
  try {
    const { threadId } = req.params;

    if (isDbConnected()) {
      const result = await query(
        'SELECT * FROM chat_messages WHERE thread_id = $1 ORDER BY created_at ASC',
        [threadId]
      );
      return res.json({ success: true, data: result.rows });
    }

    const msgs = memoryStore.chats.filter(c => c.thread_id === threadId);
    res.json({ success: true, data: msgs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST message to a thread
router.post('/messages', async (req, res) => {
  try {
    const { thread_id, sender_id, sender_name, text } = req.body;

    if (!thread_id || !sender_id || !text) {
      return res.status(400).json({ success: false, error: 'thread_id, sender_id, and text are required.' });
    }

    if (isDbConnected()) {
      const result = await query(`
        INSERT INTO chat_messages (thread_id, sender_id, sender_name, text)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `, [thread_id, sender_id, sender_name || 'Student', text]);

      return res.status(201).json({ success: true, message: result.rows[0] });
    }

    const newMsg = {
      id: Date.now(),
      thread_id,
      sender_id,
      sender_name: sender_name || 'Student',
      text,
      created_at: new Date().toISOString()
    };

    memoryStore.chats.push(newMsg);
    res.status(201).json({ success: true, message: newMsg });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
