import React, { useState, useRef } from 'react';
import { 
  X, 
  UserPlus, 
  LogIn, 
  Check, 
  ShieldCheck, 
  ArrowRight, 
  UploadCloud, 
  Camera, 
  Trash2, 
  Mail, 
  Phone, 
  Lock, 
  IdCard, 
  Building, 
  GraduationCap, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import { 
  registerStudent, 
  loginStudent 
} from '../data/studentAuthService';

export default function AuthModal({ 
  isOpen, 
  onClose, 
  onLoginSuccess, 
  onShowToast, 
  initialMode = 'signup' // 'signup' | 'login'
}) {
  const [activeTab, setActiveTab] = useState(initialMode); // 'signup' | 'login'
  const [errorMsg, setErrorMsg] = useState('');
  const [successBanner, setSuccessBanner] = useState('');

  // Sign Up Form State
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [department, setDepartment] = useState('B.Tech Computer Science (CSE)');
  const [year, setYear] = useState('2nd Year');
  const [hostel, setHostel] = useState('Hostel Block B');
  const [room, setRoom] = useState('Room 204');
  const [phone, setPhone] = useState('+91 ');
  const [bio, setBio] = useState('');

  // Computer Photo Upload
  const fileInputRef = useRef(null);
  const [uploadedAvatar, setUploadedAvatar] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');

  // Log In Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrorMsg('Please select a valid image file (JPG, PNG, WEBP).');
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        setErrorMsg('Image size must be under 8MB.');
        return;
      }
      setUploadedFileName(file.name);
      setUploadedFileSize((file.size / 1024).toFixed(1) + ' KB');

      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedAvatar(event.target.result);
        setErrorMsg('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setUploadedAvatar(null);
    setUploadedFileName('');
    setUploadedFileSize('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Sign Up Handler
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessBanner('');

    // Validations
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!studentId.trim()) {
      setErrorMsg('Please enter your official Campus Roll Number / Student ID.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid campus / student email address.');
      return;
    }
    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-check.');
      return;
    }

    const newStudentData = {
      name: name.trim(),
      studentId: studentId.trim(),
      email: email.trim(),
      password: password,
      department: department.trim(),
      year: year,
      hostel: hostel.trim() || 'Campus Hostel',
      room: room.trim() || 'Room 101',
      phone: phone.trim() || '+91 98000 00000',
      bio: bio.trim() || `${year} ${department} student | Active on Campus Connect.`,
      avatar: uploadedAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    };

    const res = await registerStudent(newStudentData);

    if (!res.success) {
      setErrorMsg(res.error);
      return;
    }

    // Successfully registered: Switch to Log In tab and pre-fill email
    setSuccessBanner(`🎉 Account created successfully for ${res.student.name}! Now please log in with your password.`);
    setLoginIdentifier(res.student.email);
    setLoginPassword('');
    setActiveTab('login');
    if (onShowToast) {
      onShowToast(`🎉 Account registered for ${res.student.name}! Please log in.`);
    }
  };

  // Log In Handler
  const handleLogIn = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessBanner('');

    if (!loginIdentifier.trim()) {
      setErrorMsg('Please enter your Campus Email or Student ID.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your password.');
      return;
    }

    const res = await loginStudent(loginIdentifier, loginPassword);

    if (!res.success) {
      setErrorMsg(res.error);
      return;
    }

    if (onShowToast) {
      onShowToast(`👋 Welcome back, ${res.student.name}! Logged in successfully.`);
    }

    if (onLoginSuccess) {
      onLoginSuccess(res.student);
    }
    if (onClose) {
      onClose();
    }
  };

  // Demo Credentials Fill
  const handleFillDemo = (demoEmail, demoPass) => {
    setLoginIdentifier(demoEmail);
    setLoginPassword(demoPass);
    setErrorMsg('');
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 1200 }}>
      <div 
        className="modal-card" 
        style={{ 
          maxWidth: 620, 
          maxHeight: '92vh', 
          overflowY: 'auto', 
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 18,
          boxShadow: '0 20px 40px rgba(15, 23, 42, 0.22)',
          border: '1px solid #cbd5e1'
        }} 
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div style={{
          padding: '20px 24px 16px',
          borderBottom: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          position: 'relative'
        }}>
          {onClose && (
            <button 
              className="modal-close-btn"
              onClick={onClose}
              style={{ position: 'absolute', top: 16, right: 16 }}
              title="Close"
            >
              <X size={18} />
            </button>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #1a68ff 0%, #0d47a1 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(26, 104, 255, 0.3)'
            }}>
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Campus Connect Portal
              </h2>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '2px 0 0' }}>
                Verified Student Marketplace &amp; Community Access
              </p>
            </div>
          </div>

          {/* Navigation Tabs: Sign Up first, then Log In */}
          <div style={{
            display: 'flex',
            backgroundColor: '#f1f5f9',
            padding: 4,
            borderRadius: 10,
            marginTop: 16,
            gap: 4
          }}>
            <button
              type="button"
              onClick={() => {
                setActiveTab('signup');
                setErrorMsg('');
              }}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '9px 14px',
                borderRadius: 8,
                fontSize: '0.85rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                backgroundColor: activeTab === 'signup' ? '#ffffff' : 'transparent',
                color: activeTab === 'signup' ? '#1a68ff' : '#64748b',
                boxShadow: activeTab === 'signup' ? '0 2px 6px rgba(0, 0, 0, 0.08)' : 'none'
              }}
            >
              <UserPlus size={16} />
              <span>1. Student Sign Up</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setErrorMsg('');
              }}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '9px 14px',
                borderRadius: 8,
                fontSize: '0.85rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                backgroundColor: activeTab === 'login' ? '#ffffff' : 'transparent',
                color: activeTab === 'login' ? '#1a68ff' : '#64748b',
                boxShadow: activeTab === 'login' ? '0 2px 6px rgba(0, 0, 0, 0.08)' : 'none'
              }}
            >
              <LogIn size={16} />
              <span>2. Student Log In</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '20px 24px', backgroundColor: '#f8fafc', flex: 1 }}>
          
          {/* Success Banner */}
          {successBanner && (
            <div style={{
              backgroundColor: '#ecfdf5',
              border: '1px solid #6ee7b7',
              borderRadius: 10,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
              color: '#065f46',
              fontSize: '0.85rem'
            }}>
              <CheckCircle2 size={18} color="#059669" />
              <div style={{ fontWeight: 600 }}>{successBanner}</div>
            </div>
          )}

          {/* Error Message */}
          {errorMsg && (
            <div style={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: 10,
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
              color: '#991b1b',
              fontSize: '0.85rem'
            }}>
              <AlertCircle size={18} color="#dc2626" />
              <div style={{ fontWeight: 600 }}>{errorMsg}</div>
            </div>
          )}

          {/* ================= TAB 1: SIGN UP ================= */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              
              <div style={{
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                padding: '10px 14px',
                borderRadius: 8,
                fontSize: '0.8rem',
                color: '#1e40af',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <ShieldCheck size={16} color="#1a68ff" />
                <span>
                  <strong>One Student, One Account:</strong> Enter your official campus roll number and college email. Once created, you will log in directly.
                </span>
              </div>

              {/* Computer Photo Upload */}
              <div style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 16
              }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={uploadedAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                    alt="Student Preview"
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '3px solid #1a68ff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    backgroundColor: '#1a68ff',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }} onClick={() => fileInputRef.current?.click()} title="Upload photo from computer">
                    <Camera size={12} />
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                    Upload Student Profile Photo
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                    JPG, PNG or WEBP from your computer (Max 8MB)
                  </div>
                  
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 6,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#f8fafc',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#334155',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6
                      }}
                    >
                      <UploadCloud size={14} />
                      <span>Choose From Computer</span>
                    </button>

                    {uploadedAvatar && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        style={{
                          padding: '5px 10px',
                          borderRadius: 6,
                          border: '1px solid #fecaca',
                          backgroundColor: '#fef2f2',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: '#dc2626',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                </div>
              </div>

              {/* Name & Roll Number */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Campus Roll / Student ID *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. 2024CSE105"
                    value={studentId}
                    onChange={e => setStudentId(e.target.value)}
                  />
                </div>
              </div>

              {/* College Email & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 12 }}>
                <div>
                  <label className="form-label">Official College Email *</label>
                  <input
                    type="email"
                    required
                    className="form-input"
                    placeholder="e.g. rahul.cse@campus.edu"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Phone / WhatsApp</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="form-label">Create Password * (min 6 chars)</label>
                  <input
                    type="password"
                    required
                    className="form-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    className="form-input"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Department & Year */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 12 }}>
                <div>
                  <label className="form-label">Department / Branch</label>
                  <select
                    className="form-input"
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                  >
                    <option>B.Tech Computer Science (CSE)</option>
                    <option>B.Tech Electronics &amp; Comm (ECE)</option>
                    <option>B.Tech Mechanical Engineering (ME)</option>
                    <option>B.Tech Civil Engineering</option>
                    <option>B.Tech AI &amp; Data Science</option>
                    <option>B.Tech Electrical Engineering</option>
                    <option>MBA / Management Studies</option>
                    <option>Biotechnology &amp; Bio-Engg</option>
                    <option>B.Arch Architecture</option>
                    <option>Other Campus Program</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Academic Year</label>
                  <select
                    className="form-input"
                    value={year}
                    onChange={e => setYear(e.target.value)}
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                    <option>Postgrad / PhD</option>
                  </select>
                </div>
              </div>

              {/* Hostel & Room */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label className="form-label">Hostel Residence</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Hostel Block B / Day Scholar"
                    value={hostel}
                    onChange={e => setHostel(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Room Number</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Room 204"
                    value={room}
                    onChange={e => setRoom(e.target.value)}
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="form-label">About You / Campus Bio (Optional)</label>
                <textarea
                  className="form-input"
                  rows={2}
                  placeholder="Share a short line about your hobbies, projects, or items you frequently share/trade..."
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-primary"
                style={{
                  padding: '12px 20px',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 6
                }}
              >
                <UserPlus size={18} />
                <span>Sign Up &amp; Proceed to Log In</span>
                <ArrowRight size={16} />
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                Already registered with an account?{' '}
                <span
                  style={{ color: '#1a68ff', fontWeight: 700, cursor: 'pointer' }}
                  onClick={() => {
                    setActiveTab('login');
                    setErrorMsg('');
                  }}
                >
                  Click here to Log In
                </span>
              </div>
            </form>
          )}

          {/* ================= TAB 2: LOG IN ================= */}
          {activeTab === 'login' && (
            <form onSubmit={handleLogIn} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              
              <div style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                padding: '16px 20px',
                borderRadius: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 14
              }}>
                <div>
                  <label className="form-label">Campus Email or Roll Number *</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} style={{ position: 'absolute', left: 12, top: 12, color: '#94a3b8' }} />
                    <input
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. student@campus.edu or 2024CSE105"
                      value={loginIdentifier}
                      onChange={e => setLoginIdentifier(e.target.value)}
                      style={{ paddingLeft: 36 }}
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Account Password *</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={16} style={{ position: 'absolute', left: 12, top: 12, color: '#94a3b8' }} />
                    <input
                      type="password"
                      required
                      className="form-input"
                      placeholder="Enter your student password"
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      style={{ paddingLeft: 36 }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    padding: '12px 20px',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 4
                  }}
                >
                  <LogIn size={18} />
                  <span>Log In to Campus Connect</span>
                </button>
              </div>

              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                Don't have a student account yet?{' '}
                <span
                  style={{ color: '#1a68ff', fontWeight: 700, cursor: 'pointer' }}
                  onClick={() => {
                    setActiveTab('signup');
                    setErrorMsg('');
                  }}
                >
                  Create one now (Sign Up)
                </span>
              </div>
            </form>
          )}

        </div>

        {/* Modal Bottom Footer */}
        <div style={{
          padding: '12px 24px',
          borderTop: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.75rem',
          color: '#94a3b8'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={14} color="#10b981" />
            <span>Encrypted Campus Credentials</span>
          </div>
          <span>Individual Student Accounts Only</span>
        </div>
      </div>
    </div>
  );
}
