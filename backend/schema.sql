-- ============================================================================
-- Campus Connect - PostgreSQL Schema for Render & Node.js Backend
-- ============================================================================

-- 1. Students / Users Table
CREATE TABLE IF NOT EXISTS students (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) UNIQUE NOT NULL,
  student_id VARCHAR(64) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  department VARCHAR(120) DEFAULT 'B.Tech Student',
  year VARCHAR(64) DEFAULT '2nd Year',
  hostel VARCHAR(64) DEFAULT 'Hostel Block B',
  room VARCHAR(64) DEFAULT 'Room 204',
  phone VARCHAR(32) DEFAULT '',
  bio TEXT DEFAULT '',
  avatar TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Marketplace Listings
CREATE TABLE IF NOT EXISTS listings (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  original_price NUMERIC(10, 2),
  category VARCHAR(64) NOT NULL,
  condition VARCHAR(64) NOT NULL,
  location VARCHAR(120) NOT NULL,
  type VARCHAR(32) NOT NULL DEFAULT 'For Sale',
  seller_name VARCHAR(120) NOT NULL,
  seller_role VARCHAR(120) DEFAULT 'Verified Student',
  seller_avatar TEXT,
  seller_contact VARCHAR(64),
  seller_user_id VARCHAR(64),
  time_posted VARCHAR(64) DEFAULT 'Just now',
  is_sold BOOLEAN DEFAULT FALSE,
  image_url TEXT,
  description TEXT,
  specs JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Lost & Found Notices
CREATE TABLE IF NOT EXISTS lost_and_found (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(64) NOT NULL,
  type VARCHAR(32) NOT NULL, -- 'Lost' | 'Found'
  location VARCHAR(120) NOT NULL,
  date VARCHAR(64),
  status VARCHAR(32) NOT NULL DEFAULT 'Open', -- 'Open' | 'Claimed' | 'Resolved'
  contact VARCHAR(120) NOT NULL,
  creator_name VARCHAR(120),
  creator_id VARCHAR(64),
  image TEXT,
  image_url TEXT,
  description TEXT,
  time_posted VARCHAR(64) DEFAULT 'Just now',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Campus Feedback & Suggestions
CREATE TABLE IF NOT EXISTS feedback (
  id SERIAL PRIMARY KEY,
  category VARCHAR(64) NOT NULL,
  location VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  author_name VARCHAR(120) NOT NULL,
  author_role VARCHAR(120) DEFAULT 'Student',
  author_avatar TEXT,
  rating INTEGER DEFAULT 5,
  upvotes INTEGER DEFAULT 0,
  status VARCHAR(32) DEFAULT 'Submitted',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Wishlists / Saved Items
CREATE TABLE IF NOT EXISTS wishlists (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  listing_id VARCHAR(64) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT uq_user_listing UNIQUE (user_id, listing_id)
);

-- 6. Chat Messages
CREATE TABLE IF NOT EXISTS chat_messages (
  id SERIAL PRIMARY KEY,
  thread_id VARCHAR(120) NOT NULL,
  sender_id VARCHAR(64) NOT NULL,
  sender_name VARCHAR(120) NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_listings_created_at ON listings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_laf_created_at ON lost_and_found(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wishlists_user ON wishlists(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_thread ON chat_messages(thread_id, created_at ASC);
