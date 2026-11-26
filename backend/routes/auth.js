import { Router } from 'express';
import { query, memoryStore, isDbConnected } from '../db.js';

const router = Router();

// Register new student
router.post('/register', async (req, res) => {
  try {
    const { name, email, studentId, password, department, year, hostel, room, phone, bio, avatar } = req.body;

    if (!name || !email || !studentId || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, roll number, and password are required.' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanStudentId = studentId.toUpperCase().trim();
    const newId = `stu-${Date.now()}`;

    // 1. If PostgreSQL is connected
    if (isDbConnected()) {
      const checkRes = await query(
        'SELECT id FROM students WHERE LOWER(email) = $1 OR UPPER(student_id) = $2',
        [cleanEmail, cleanStudentId]
      );

      if (checkRes.rows.length > 0) {
        return res.status(409).json({ success: false, error: 'A student with this campus email or roll number already exists.' });
      }

      const insertRes = await query(`
        INSERT INTO students (id, name, email, student_id, password, department, year, hostel, room, phone, bio, avatar)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        RETURNING id, name, email, student_id, department, year, hostel, room, phone, bio, avatar, created_at
      `, [
        newId,
        name.trim(),
        cleanEmail,
        cleanStudentId,
        password,
        department || 'B.Tech Student',
        year || '2nd Year',
        hostel || 'Hostel Block B',
        room || 'Room 204',
        phone || '',
        bio || '',
        avatar || ''
      ]);

      const s = insertRes.rows[0];
      return res.status(201).json({
        success: true,
        source: 'postgresql',
        student: {
          id: s.id,
          name: s.name,
          email: s.email,
          studentId: s.student_id,
          department: s.department,
          year: s.year,
          hostel: s.hostel,
          room: s.room,
          phone: s.phone,
          bio: s.bio,
          avatar: s.avatar,
          verified: true
        }
      });
    }

    // 2. Fallback to Memory Store
    const exists = memoryStore.students.find(
      s => s.email.toLowerCase() === cleanEmail || s.student_id.toUpperCase() === cleanStudentId
    );

    if (exists) {
      return res.status(409).json({ success: false, error: 'A student with this campus email or roll number already exists.' });
    }

    const newStudent = {
      id: newId,
      name: name.trim(),
      email: cleanEmail,
      student_id: cleanStudentId,
      password,
      department: department || 'B.Tech Student',
      year: year || '2nd Year',
      hostel: hostel || 'Hostel Block B',
      room: room || 'Room 204',
      phone: phone || '',
      bio: bio || '',
      avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      created_at: new Date().toISOString()
    };

    memoryStore.students.push(newStudent);

    res.status(201).json({
      success: true,
      source: 'memory',
      student: {
        id: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        studentId: newStudent.student_id,
        department: newStudent.department,
        year: newStudent.year,
        hostel: newStudent.hostel,
        room: newStudent.room,
        phone: newStudent.phone,
        bio: newStudent.bio,
        avatar: newStudent.avatar,
        verified: true
      }
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ success: false, error: 'Server error registering student: ' + err.message });
  }
});

// Login student
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ success: false, error: 'Please enter campus email/roll number and password.' });
    }

    const cleanId = identifier.trim().toLowerCase();

    // 1. PostgreSQL check
    if (isDbConnected()) {
      const result = await query(`
        SELECT id, name, email, student_id, password, department, year, hostel, room, phone, bio, avatar, created_at
        FROM students
        WHERE LOWER(email) = $1 OR LOWER(student_id) = $1
      `, [cleanId]);

      if (result.rows.length === 0) {
        return res.status(401).json({ success: false, error: 'No student account found with this email or roll number.' });
      }

      const s = result.rows[0];
      if (s.password !== password) {
        return res.status(401).json({ success: false, error: 'Incorrect password. Please verify your credentials.' });
      }

      return res.json({
        success: true,
        source: 'postgresql',
        student: {
          id: s.id,
          name: s.name,
          email: s.email,
          studentId: s.student_id,
          department: s.department,
          year: s.year,
          hostel: s.hostel,
          room: s.room,
          phone: s.phone,
          bio: s.bio,
          avatar: s.avatar,
          verified: true
        }
      });
    }

    // 2. Memory store check
    const student = memoryStore.students.find(
      s => s.email.toLowerCase() === cleanId || s.student_id.toLowerCase() === cleanId
    );

    if (!student) {
      return res.status(401).json({ success: false, error: 'No student account found with this email or roll number.' });
    }

    if (student.password !== password) {
      return res.status(401).json({ success: false, error: 'Incorrect password. Please verify your credentials.' });
    }

    res.json({
      success: true,
      source: 'memory',
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        studentId: student.student_id,
        department: student.department,
        year: student.year,
        hostel: student.hostel,
        room: student.room,
        phone: student.phone,
        bio: student.bio,
        avatar: student.avatar,
        verified: true
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, error: 'Server error logging in: ' + err.message });
  }
});

// Update student profile
router.put('/profile/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department, year, hostel, room, phone, bio, avatar } = req.body;

    if (isDbConnected()) {
      const updateRes = await query(`
        UPDATE students
        SET name = COALESCE($1, name),
            department = COALESCE($2, department),
            year = COALESCE($3, year),
            hostel = COALESCE($4, hostel),
            room = COALESCE($5, room),
            phone = COALESCE($6, phone),
            bio = COALESCE($7, bio),
            avatar = COALESCE($8, avatar)
        WHERE id = $9
        RETURNING id, name, email, student_id, department, year, hostel, room, phone, bio, avatar
      `, [name, department, year, hostel, room, phone, bio, avatar, id]);

      if (updateRes.rows.length === 0) {
        return res.status(404).json({ success: false, error: 'Student not found.' });
      }

      const s = updateRes.rows[0];
      return res.json({
        success: true,
        student: {
          id: s.id,
          name: s.name,
          email: s.email,
          studentId: s.student_id,
          department: s.department,
          year: s.year,
          hostel: s.hostel,
          room: s.room,
          phone: s.phone,
          bio: s.bio,
          avatar: s.avatar,
          verified: true
        }
      });
    }

    const s = memoryStore.students.find(s => s.id === id);
    if (!s) return res.status(404).json({ success: false, error: 'Student not found.' });

    if (name) s.name = name;
    if (department) s.department = department;
    if (year) s.year = year;
    if (hostel) s.hostel = hostel;
    if (room) s.room = room;
    if (phone) s.phone = phone;
    if (bio !== undefined) s.bio = bio;
    if (avatar) s.avatar = avatar;

    res.json({
      success: true,
      student: {
        id: s.id,
        name: s.name,
        email: s.email,
        studentId: s.student_id,
        department: s.department,
        year: s.year,
        hostel: s.hostel,
        room: s.room,
        phone: s.phone,
        bio: s.bio,
        avatar: s.avatar,
        verified: true
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
