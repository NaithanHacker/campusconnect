import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { Pool } = pg;

let pool = null;
let isConnected = false;

// In-Memory store fallback for offline/local development without PostgreSQL
export const memoryStore = {
  students: [
    {
      id: 'stu-harshit',
      name: 'Harshit',
      department: 'B.Tech CSE',
      year: '3rd Year',
      student_id: '2023CSE0442',
      hostel: 'Hostel Block C',
      room: 'Room 304',
      email: 'harshit.cse@campus.edu',
      password: 'campus123',
      phone: '+91 98765 43210',
      bio: '3rd Year CSE undergrad | Web Dev & AI enthusiast | Sharing textbooks, notes & dorm equipment.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    },
    {
      id: 'stu-sneha',
      name: 'Sneha Sharma',
      department: 'B.Tech ECE',
      year: '2nd Year',
      student_id: '2023ECE0118',
      hostel: 'Hostel Block A',
      room: 'Room 108',
      email: 'sneha.ece@campus.edu',
      password: 'campus123',
      phone: '+91 98123 45678',
      bio: '2nd Year ECE student | Robotics & IoT club head | Sharing engineering math & circuit components.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    },
    {
      id: 'stu-aman',
      name: 'Aman Verma',
      department: 'B.Tech ME',
      year: '4th Year',
      student_id: '2022ME0091',
      hostel: 'Hostel Block B',
      room: 'Room 214',
      email: 'aman.me@campus.edu',
      password: 'campus123',
      phone: '+91 97654 32109',
      bio: 'Final year mechanical student | Selling cooler, study desk & lab manuals before graduation.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    }
  ],
  listings: [
    {
      id: 1,
      title: "MacBook Air M1 (8GB/256GB)",
      price: 25000,
      category: "Electronics",
      condition: "Used - Good",
      location: "Hostel Block C",
      time_posted: "2 hours ago",
      seller_name: "Aayush S.",
      seller_role: "3rd Year CSE",
      seller_avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
      image_url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
      description: "MacBook Air M1 space grey, battery health 91%. Perfectly working for coding and assignments. Original 30W adapter included.",
      type: "For Sale",
      is_sold: false,
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      title: "Engineering Mathematics (Textbook)",
      price: 400,
      category: "Books",
      condition: "Used - Like New",
      location: "Academic Block",
      time_posted: "4 hours ago",
      seller_name: "Sneha K.",
      seller_role: "2nd Year ECE",
      seller_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
      image_url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
      description: "Higher Engineering Mathematics by B.S. Grewal. Complete syllabus covered for Sem 1 to 4. Zero torn pages.",
      type: "For Sale",
      is_sold: false,
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      title: "Ergonomic Mesh Study Chair",
      price: 1500,
      category: "Furniture",
      condition: "Used - Good",
      location: "Hostel Block B",
      time_posted: "6 hours ago",
      seller_name: "Rohan P.",
      seller_role: "4th Year ME",
      seller_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
      image_url: "https://images.unsplash.com/photo-1580481077195-c3a821a5060f?w=800&auto=format&fit=crop&q=80",
      description: "Adjustable height office chair with hydraulic lift. Selling because graduating this semester.",
      type: "For Sale",
      is_sold: false,
      created_at: new Date().toISOString()
    }
  ],
  lostAndFound: [
    {
      id: 1,
      title: "Casio FX-991EX Scientific Calculator",
      category: "Electronics",
      type: "Lost",
      location: "Library 2nd Floor, Table 14",
      date: "Today, 11:30 AM",
      status: "Open",
      contact: "Aayush S. (Room 304, Block C)",
      creator_name: "Aayush S.",
      creator_id: "stu-aayush",
      image_url: "https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48f?w=800&auto=format&fit=crop&q=80",
      description: "Left my calculator with a small black dragon sticker on the back cover. Has my roll number taped inside the sliding case.",
      time_posted: "35 mins ago",
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      title: "College ID Card (CSE 2024 Batch)",
      category: "Documents",
      type: "Found",
      location: "Near Nescafe / Canteen stairs",
      date: "Yesterday evening",
      status: "Open",
      contact: "Harshit (Block C)",
      creator_name: "Harshit",
      creator_id: "stu-harshit",
      image_url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80",
      description: "Found college student ID card on the bench near Nescafe kiosk. Blue lanyard attached.",
      time_posted: "2 hours ago",
      created_at: new Date().toISOString()
    }
  ],
  feedback: [
    {
      id: 1,
      category: "Hostel & Facilities",
      location: "Hostel Block C (3rd Floor)",
      description: "Wifi in Block C library and 3rd floor wing is patchy and disconnects frequently after 9pm during exam prep hours.",
      author_name: "Rahul Verma",
      author_role: "3rd Year CSE",
      author_avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
      rating: 5,
      upvotes: 214,
      status: "Under Review",
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      category: "Academic & Labs",
      location: "Computer Lab 4 (Mechanical Wing)",
      description: "Multiple lab keyboards have stuck spacebars and need replacement before upcoming CAD practical exams.",
      author_name: "Sneha K.",
      author_role: "2nd Year ECE",
      author_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
      rating: 4,
      upvotes: 98,
      status: "In Progress",
      created_at: new Date().toISOString()
    }
  ],
  wishlists: [],
  chats: []
};

export async function initDatabase() {
  const dbUrl = process.env.DATABASE_URL;

  if (!dbUrl) {
    console.log('ℹ️  No DATABASE_URL set. Running in resilient In-Memory storage mode.');
    return false;
  }

  try {
    const isCloudDb = dbUrl.includes('render.com') || dbUrl.includes('neon.tech') || dbUrl.includes('supabase.co');
    pool = new Pool({
      connectionString: dbUrl,
      ssl: isCloudDb ? { rejectUnauthorized: false } : false
    });

    // Test connection
    const client = await pool.connect();
    isConnected = true;
    console.log('✅ PostgreSQL database connected successfully.');

    // Initialize Schema
    await client.query(`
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

      CREATE TABLE IF NOT EXISTS lost_and_found (
        id SERIAL PRIMARY KEY,
        title VARCHAR(200) NOT NULL,
        category VARCHAR(64) NOT NULL,
        type VARCHAR(32) NOT NULL,
        location VARCHAR(120) NOT NULL,
        date VARCHAR(64),
        status VARCHAR(32) NOT NULL DEFAULT 'Open',
        contact VARCHAR(120) NOT NULL,
        creator_name VARCHAR(120),
        creator_id VARCHAR(64),
        image TEXT,
        image_url TEXT,
        description TEXT,
        time_posted VARCHAR(64) DEFAULT 'Just now',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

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

      CREATE TABLE IF NOT EXISTS wishlists (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(64) NOT NULL,
        listing_id VARCHAR(64) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        CONSTRAINT uq_user_listing UNIQUE (user_id, listing_id)
      );

      CREATE TABLE IF NOT EXISTS chat_messages (
        id SERIAL PRIMARY KEY,
        thread_id VARCHAR(120) NOT NULL,
        sender_id VARCHAR(64) NOT NULL,
        sender_name VARCHAR(120) NOT NULL,
        text TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // Seed students if empty
    const { rows: studentRows } = await client.query('SELECT COUNT(*) FROM students');
    if (parseInt(studentRows[0].count, 10) === 0) {
      console.log('🌱 Seeding initial student accounts...');
      for (const s of memoryStore.students) {
        await client.query(`
          INSERT INTO students (id, name, email, student_id, password, department, year, hostel, room, phone, bio, avatar)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
          ON CONFLICT DO NOTHING
        `, [s.id, s.name, s.email, s.student_id, s.password, s.department, s.year, s.hostel, s.room, s.phone, s.bio, s.avatar]);
      }
    }

    // Seed listings if empty
    const { rows: listingRows } = await client.query('SELECT COUNT(*) FROM listings');
    if (parseInt(listingRows[0].count, 10) === 0) {
      console.log('🌱 Seeding initial campus listings...');
      for (const l of memoryStore.listings) {
        await client.query(`
          INSERT INTO listings (title, price, category, condition, location, seller_name, seller_role, seller_avatar, image_url, description, type, is_sold)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `, [l.title, l.price, l.category, l.condition, l.location, l.seller_name, l.seller_role, l.seller_avatar, l.image_url, l.description, l.type, l.is_sold]);
      }
    }

    // Seed lost and found if empty
    const { rows: lafRows } = await client.query('SELECT COUNT(*) FROM lost_and_found');
    if (parseInt(lafRows[0].count, 10) === 0) {
      console.log('🌱 Seeding initial Lost & Found notices...');
      for (const item of memoryStore.lostAndFound) {
        await client.query(`
          INSERT INTO lost_and_found (title, category, type, location, date, status, contact, creator_name, creator_id, image_url, description, time_posted)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `, [item.title, item.category, item.type, item.location, item.date, item.status, item.contact, item.creator_name, item.creator_id, item.image_url, item.description, item.time_posted]);
      }
    }

    // Seed feedback if empty
    const { rows: fbRows } = await client.query('SELECT COUNT(*) FROM feedback');
    if (parseInt(fbRows[0].count, 10) === 0) {
      console.log('🌱 Seeding initial campus feedback...');
      for (const f of memoryStore.feedback) {
        await client.query(`
          INSERT INTO feedback (category, location, description, author_name, author_role, author_avatar, rating, upvotes, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `, [f.category, f.location, f.description, f.author_name, f.author_role, f.author_avatar, f.rating, f.upvotes, f.status]);
      }
    }

    client.release();
    return true;
  } catch (err) {
    console.error('⚠️  PostgreSQL connection error:', err.message);
    console.log('🔄 Continuing with In-Memory storage fallback.');
    isConnected = false;
    return false;
  }
}

export async function query(text, params = []) {
  if (isConnected && pool) {
    return await pool.query(text, params);
  }
  return null;
}

export function isDbConnected() {
  return isConnected;
}
