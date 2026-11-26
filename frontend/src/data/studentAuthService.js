import { CURRENT_USER } from './mockData';

const STORAGE_REGISTERED = 'campus_registered_students';
const STORAGE_CURRENT_STUDENT = 'campus_current_student';
const STORAGE_CURRENT_USER = 'campus_current_user';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function getUrl(endpoint) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (API_BASE_URL) {
    return `${API_BASE_URL}${cleanEndpoint}`;
  }
  return cleanEndpoint;
}

export const DEFAULT_REGISTERED_STUDENTS = [
  {
    id: 'stu-harshit',
    name: 'Harshit',
    department: 'B.Tech CSE',
    year: '3rd Year',
    studentId: '2023CSE0442',
    hostel: 'Hostel Block C',
    room: 'Room 304',
    email: 'harshit.cse@campus.edu',
    password: 'campus123',
    phone: '+91 98765 43210',
    bio: '3rd Year CSE undergrad | Web Dev & AI enthusiast | Sharing textbooks, notes & dorm equipment.',
    joinedDate: 'August 2023',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    verified: true,
    rating: 4.9,
    reviewsCount: 14,
    responseSpeed: '< 15 mins',
    badges: [
      { id: 'b1', title: 'Verified Student', desc: 'Official campus domain & ID verified', icon: 'ShieldCheck', color: '#10b981' },
      { id: 'b2', title: 'Top Rated Peer', desc: '4.9+ rating across 10+ trades', icon: 'Star', color: '#f59e0b' },
      { id: 'b3', title: 'Quick Responder', desc: 'Replies within 15 minutes', icon: 'Zap', color: '#3b82f6' }
    ]
  },
  {
    id: 'stu-sneha',
    name: 'Sneha Sharma',
    department: 'B.Tech ECE',
    year: '2nd Year',
    studentId: '2023ECE0118',
    hostel: 'Hostel Block A',
    room: 'Room 108',
    email: 'sneha.ece@campus.edu',
    password: 'campus123',
    phone: '+91 98123 45678',
    bio: '2nd Year ECE student | Robotics & IoT club head | Sharing engineering math & circuit components.',
    joinedDate: 'August 2023',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    verified: true,
    rating: 5.0,
    reviewsCount: 9,
    responseSpeed: '< 10 mins',
    badges: [
      { id: 'b1', title: 'Verified Student', desc: 'Official campus domain & ID verified', icon: 'ShieldCheck', color: '#10b981' },
      { id: 'b2', title: 'Tech Contributor', desc: 'Helped 20+ students in lab work', icon: 'Sparkles', color: '#8b5cf6' }
    ]
  },
  {
    id: 'stu-aman',
    name: 'Aman Verma',
    department: 'B.Tech ME',
    year: '4th Year',
    studentId: '2022ME0091',
    hostel: 'Hostel Block B',
    room: 'Room 214',
    email: 'aman.me@campus.edu',
    password: 'campus123',
    phone: '+91 97654 32109',
    bio: 'Final year mechanical student | Selling cooler, study desk & lab manuals before graduation.',
    joinedDate: 'August 2022',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    verified: true,
    rating: 4.8,
    reviewsCount: 22,
    responseSpeed: '< 20 mins',
    badges: [
      { id: 'b1', title: 'Verified Student', desc: 'Official campus domain & ID verified', icon: 'ShieldCheck', color: '#10b981' },
      { id: 'b2', title: 'Campus Senior', desc: 'Active student seller for 2+ years', icon: 'Award', color: '#0ea5e9' }
    ]
  }
];

export function findStudentByNameOrRole(query) {
  if (!query) return null;
  const q = String(query).toLowerCase().trim();
  const all = getAllStudents();
  return all.find(s =>
    (s.name && s.name.toLowerCase().includes(q)) ||
    (s.department && s.department.toLowerCase().includes(q)) ||
    (s.id && s.id.toLowerCase() === q) ||
    (s.studentId && s.studentId.toLowerCase() === q)
  ) || null;
}

export function getAllStudents() {
  const stored = localStorage.getItem(STORAGE_REGISTERED);
  if (!stored) {
    localStorage.setItem(STORAGE_REGISTERED, JSON.stringify(DEFAULT_REGISTERED_STUDENTS));
    return DEFAULT_REGISTERED_STUDENTS;
  }
  try {
    const list = JSON.parse(stored);
    return Array.isArray(list) ? list : DEFAULT_REGISTERED_STUDENTS;
  } catch (e) {
    return DEFAULT_REGISTERED_STUDENTS;
  }
}

export function getCurrentStudent() {
  const storedStudent = localStorage.getItem(STORAGE_CURRENT_STUDENT);
  if (storedStudent) {
    try {
      return JSON.parse(storedStudent);
    } catch (e) {}
  }
  const storedUser = localStorage.getItem(STORAGE_CURRENT_USER);
  if (storedUser) {
    try {
      return JSON.parse(storedUser);
    } catch (e) {}
  }
  return null;
}

export function setCurrentStudent(student) {
  if (!student) {
    localStorage.removeItem(STORAGE_CURRENT_STUDENT);
    localStorage.removeItem(STORAGE_CURRENT_USER);
    return;
  }
  localStorage.setItem(STORAGE_CURRENT_STUDENT, JSON.stringify(student));
  localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(student));
}

export function logoutStudent() {
  setCurrentStudent(null);
}

/**
 * Register a new student (Sign Up)
 * Connects directly to Node.js & PostgreSQL backend with local cache.
 */
export async function registerStudent(studentData) {
  const emailTrimmed = (studentData.email || '').toLowerCase().trim();
  const studentIdTrimmed = (studentData.studentId || '').toUpperCase().trim();

  // 1. Try Node.js Express backend
  try {
    const res = await fetch(getUrl('/api/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: studentData.name.trim(),
        email: emailTrimmed,
        studentId: studentIdTrimmed,
        password: studentData.password || 'campus123',
        department: studentData.department || 'B.Tech Student',
        year: studentData.year || '2nd Year',
        hostel: studentData.hostel || 'Hostel Block B',
        room: studentData.room || 'Room 204',
        phone: studentData.phone || '+91 98000 00000',
        bio: studentData.bio || '',
        avatar: studentData.avatar || ''
      })
    });

    const result = await res.json();

    if (!res.ok || !result.success) {
      return {
        success: false,
        error: result.error || 'Failed to create student account.'
      };
    }

    const student = result.student;
    // Sync local cache
    const all = getAllStudents();
    const updated = [student, ...all.filter(s => s.id !== student.id)];
    localStorage.setItem(STORAGE_REGISTERED, JSON.stringify(updated));

    return {
      success: true,
      student,
      source: result.source || 'backend'
    };
  } catch (err) {
    console.warn('API register error, saving to local cache:', err);
  }

  // 2. Resilient Fallback to LocalStorage
  const all = getAllStudents();
  const existingEmail = all.find(s => (s.email || '').toLowerCase().trim() === emailTrimmed);
  if (existingEmail) {
    return {
      success: false,
      error: `An account is already registered with email "${emailTrimmed}". Please log in.`
    };
  }

  const existingId = all.find(s => (s.studentId || '').toUpperCase().trim() === studentIdTrimmed);
  if (existingId) {
    return {
      success: false,
      error: `An account is already registered with Student ID "${studentIdTrimmed}". Please log in.`
    };
  }

  const newStudent = {
    id: `stu-${Date.now()}`,
    name: studentData.name.trim(),
    studentId: studentIdTrimmed,
    email: emailTrimmed,
    password: studentData.password || 'campus123',
    department: studentData.department || 'B.Tech Student',
    year: studentData.year || '1st Year',
    hostel: studentData.hostel || 'Campus Hostel',
    room: studentData.room || 'Room 101',
    phone: studentData.phone || '+91 98000 00000',
    bio: studentData.bio?.trim() || `${studentData.year || '1st Year'} student | Active member of Campus Connect.`,
    avatar: studentData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    verified: true,
    rating: 5.0,
    reviewsCount: 0,
    responseSpeed: '< 15 mins',
    joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    badges: [
      { id: 'b1', title: 'Verified Student', desc: 'Campus domain & ID verified', icon: 'ShieldCheck', color: '#10b981' },
      { id: 'b2', title: 'New Peer', desc: 'Joined Campus Connect', icon: 'Sparkles', color: '#3b82f6' }
    ]
  };

  const updated = [newStudent, ...all];
  localStorage.setItem(STORAGE_REGISTERED, JSON.stringify(updated));

  return {
    success: true,
    student: newStudent,
    source: 'local'
  };
}

/**
 * Log in student using Email or Student ID + Password
 * Authenticates against Node.js & PostgreSQL backend with fallback.
 */
export async function loginStudent(identifier, password) {
  if (!identifier || !identifier.trim()) {
    return { success: false, error: 'Please enter your Campus Email or Student ID / Roll Number.' };
  }
  if (!password) {
    return { success: false, error: 'Please enter your password.' };
  }

  const q = identifier.trim().toLowerCase();

  // 1. Try Node.js Express backend
  try {
    const res = await fetch(getUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: q, password })
    });

    const result = await res.json();

    if (res.ok && result.success && result.student) {
      const student = result.student;
      setCurrentStudent(student);

      // Sync local cache
      const all = getAllStudents();
      const updated = [student, ...all.filter(s => s.id !== student.id)];
      localStorage.setItem(STORAGE_REGISTERED, JSON.stringify(updated));

      return {
        success: true,
        student,
        source: result.source || 'backend'
      };
    } else if (result.error && !result.error.includes('Server error')) {
      return { success: false, error: result.error };
    }
  } catch (err) {
    console.warn('API login check failed, using local dataset:', err);
  }

  // 2. Fallback to LocalStorage
  const all = getAllStudents();
  const student = all.find(s => 
    (s.email && s.email.toLowerCase() === q) ||
    (s.studentId && s.studentId.toLowerCase() === q)
  );

  if (!student) {
    return {
      success: false,
      error: `No registered student found for "${identifier}". Please Sign Up to create your student account.`
    };
  }

  if (student.password && student.password !== password) {
    return {
      success: false,
      error: 'Incorrect password. Please verify and try again.'
    };
  }

  setCurrentStudent(student);
  return {
    success: true,
    student,
    source: 'local'
  };
}

export async function updateStudentProfile(studentId, updates) {
  try {
    const res = await fetch(getUrl(`/api/auth/profile/${studentId}`), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const result = await res.json();
    if (res.ok && result.success) {
      setCurrentStudent(result.student);
      return result.student;
    }
  } catch (err) {
    console.warn('API update profile failed, updating local storage:', err);
  }

  const current = getCurrentStudent();
  if (current && current.id === studentId) {
    const updated = { ...current, ...updates };
    setCurrentStudent(updated);

    const all = getAllStudents();
    const updatedAll = all.map(s => s.id === studentId ? { ...s, ...updates } : s);
    localStorage.setItem(STORAGE_REGISTERED, JSON.stringify(updatedAll));
    return updated;
  }
  return null;
}
