import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

import { initDatabase, isDbConnected } from './db.js';
import authRouter from './routes/auth.js';
import listingsRouter from './routes/listings.js';
import lostAndFoundRouter from './routes/lostAndFound.js';
import feedbackRouter from './routes/feedback.js';
import chatsRouter from './routes/chats.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Request logging in development
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path.startsWith('/api')) {
      console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path} ${res.statusCode} (${duration}ms)`);
    }
  });
  next();
});

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/lost-and-found', lostAndFoundRouter);
app.use('/api/feedback', feedbackRouter);
app.use('/api/chats', chatsRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Campus Connect Node.js & PostgreSQL Backend',
    database: isDbConnected() ? 'PostgreSQL (Connected)' : 'Resilient In-Memory Mode',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Serve the frontend build in production when it exists.
const distPath = path.resolve(__dirname, '../frontend/dist');
if (fs.existsSync(distPath)) {
  console.log(`📦 Serving production client build from ${distPath}`);
  app.use(express.static(distPath));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      message: 'Campus Connect Backend API is running.',
      endpoints: [
        '/api/health',
        '/api/auth',
        '/api/listings',
        '/api/lost-and-found',
        '/api/feedback',
        '/api/chats'
      ]
    });
  });
}

// Start server and initialize database
async function startServer() {
  await initDatabase();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`
🚀 ========================================================
   Campus Connect API Server is LIVE!
   URL: http://localhost:${PORT}
   Database: ${isDbConnected() ? 'PostgreSQL' : 'In-Memory Fallback'}
   Deployment target: Render / GitHub
========================================================
    `);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
