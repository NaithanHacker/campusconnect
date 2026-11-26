import React, { useState } from 'react';
import { X, Check, Camera, Sparkles, User, GraduationCap, MapPin, Phone, Mail } from 'lucide-react';
import { CAMPUS_LOCATIONS } from '../data/mockData';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
];

export default function EditProfileModal({ isOpen, onClose, currentUser, onSave }) {
  const [name, setName] = useState(currentUser.name || '');
  const [department, setDepartment] = useState(currentUser.department || 'B.Tech CSE');
  const [year, setYear] = useState(currentUser.year || '3rd Year');
  const [studentId, setStudentId] = useState(currentUser.studentId || '');
  const [hostel, setHostel] = useState(currentUser.hostel || 'Hostel Block C');
  const [room, setRoom] = useState(currentUser.room || 'Room 304');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [bio, setBio] = useState(currentUser.bio || '');
  const [avatar, setAvatar] = useState(currentUser.avatar || AVATAR_OPTIONS[0]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const updatedUser = {
      ...currentUser,
      name: name.trim(),
      department,
      year,
      studentId: studentId.trim(),
      hostel,
      room: room.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
      avatar
    };

    onSave(updatedUser);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 8, backgroundColor: '#eff6ff', color: '#1a68ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={18} />
            </div>
            <div>
              <h2 className="modal-title" style={{ fontSize: '1.2rem' }}>Edit Student Profile</h2>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Update your campus details and verified bio</span>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Avatar Picker */}
            <div className="form-group">
              <label className="form-label">Profile Photo</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <img
                  src={avatar}
                  alt="Preview"
                  style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '3px solid #1a68ff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 6 }}>
                    Select a student avatar or paste photo URL:
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {AVATAR_OPTIONS.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`Avatar ${i}`}
                        onClick={() => setAvatar(img)}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          cursor: 'pointer',
                          border: avatar === img ? '2px solid #1a68ff' : '2px solid transparent',
                          transform: avatar === img ? 'scale(1.15)' : 'none',
                          transition: 'all 0.15s ease'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Name & Student ID */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Student Roll / ID *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 2023CSE0442"
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Department & Year */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Department / Branch</label>
                <select
                  className="form-select"
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                >
                  <option value="B.Tech CSE">B.Tech CSE</option>
                  <option value="B.Tech ECE">B.Tech ECE</option>
                  <option value="B.Tech AI &amp; DS">B.Tech AI &amp; DS</option>
                  <option value="B.Tech ME">B.Tech ME</option>
                  <option value="B.Tech EE">B.Tech EE</option>
                  <option value="B.Tech Civil">B.Tech Civil</option>
                  <option value="B.Des Design">B.Des Design</option>
                  <option value="M.Tech CSE">M.Tech CSE</option>
                  <option value="MBA Tech">MBA Tech</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Current Academic Year</label>
                <select
                  className="form-select"
                  value={year}
                  onChange={e => setYear(e.target.value)}
                >
                  <option value="1st Year">1st Year (Freshman)</option>
                  <option value="2nd Year">2nd Year (Sophomore)</option>
                  <option value="3rd Year">3rd Year (Junior)</option>
                  <option value="4th Year">4th Year (Senior)</option>
                </select>
              </div>
            </div>

            {/* Hostel Block & Room */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Hostel Residence</label>
                <select
                  className="form-select"
                  value={hostel}
                  onChange={e => setHostel(e.target.value)}
                >
                  <option value="Hostel Block A">Hostel Block A</option>
                  <option value="Hostel Block B">Hostel Block B</option>
                  <option value="Hostel Block C">Hostel Block C</option>
                  <option value="Hostel Block D">Hostel Block D</option>
                  <option value="Girls Hostel 1">Girls Hostel 1</option>
                  <option value="Girls Hostel 2">Girls Hostel 2</option>
                  <option value="Day Scholar">Day Scholar / Off-Campus</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Room Number</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Room 304"
                  value={room}
                  onChange={e => setRoom(e.target.value)}
                />
              </div>
            </div>

            {/* Phone / WhatsApp */}
            <div className="form-group">
              <label className="form-label">WhatsApp / Contact (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
              <span style={{ fontSize: '0.725rem', color: '#94a3b8' }}>
                Only shared with verified students when an in-campus deal is confirmed.
              </span>
            </div>

            {/* Bio */}
            <div className="form-group">
              <label className="form-label">Student Bio &amp; Campus Tagline</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Share your interests, courses, or what campus items you usually buy/sell..."
                value={bio}
                onChange={e => setBio(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" style={{ width: 'auto' }}>
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
