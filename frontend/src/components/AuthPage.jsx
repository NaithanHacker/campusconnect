import React, { useState, useRef, useEffect } from 'react';
import { 
  GraduationCap, 
  UserPlus, 
  LogIn, 
  ShieldCheck, 
  ArrowRight,
  ArrowLeft, 
  Camera, 
  Mail, 
  Lock, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { 
  registerStudent, 
  loginStudent 
} from '../data/studentAuthService';

export default function AuthPage({ 
  onLoginSuccess, 
  onShowToast, 
  defaultTab = 'login', // 'login' | 'signup'
  onBackToLanding
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [errorMsg, setErrorMsg] = useState('');
  const [successBanner, setSuccessBanner] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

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
      setErrorMsg('Password and confirm password do not match.');
      return;
    }

    const newStudentData = {
      name: name.trim(),
      studentId: studentId.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      phone: phone.trim() || '+91 98765 43210',
      department: department,
      year: year,
      hostel: hostel.trim() || 'Campus Hostel',
      room: room.trim() || 'Room 101',
      bio: bio.trim() || `${year} ${department} student | Active on Campus Connect.`,
      avatar: uploadedAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    };

    setIsSubmitting(true);
    try {
      const res = await registerStudent(newStudentData);

      if (!res.success) {
        setErrorMsg(res.error);
        return;
      }

      // Successfully registered: Switch to Log In tab and pre-fill email
      setSuccessBanner(`🎉 Account created successfully for ${res.student.name}! Please log in with your credentials.`);
      setLoginIdentifier(res.student.email);
      setLoginPassword('');
      setActiveTab('login');
      if (onShowToast) {
        onShowToast(`🎉 Account created successfully for ${res.student.name}! Please log in.`);
      }
    } catch (err) {
      setErrorMsg('Registration failed: ' + (err.message || 'Please try again.'));
    } finally {
      setIsSubmitting(false);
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

    setIsSubmitting(true);
    try {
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
    } catch (err) {
      setErrorMsg('Log in failed: ' + (err.message || 'Please check credentials.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFillDemo = (demoEmail, demoPass) => {
    setLoginIdentifier(demoEmail);
    setLoginPassword(demoPass);
    setErrorMsg('');
  };

  // Reusable input styling & focus handlers for crisp alignment
  const labelStyle = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#334155',
    marginBottom: 6
  };

  const inputBaseStyle = {
    width: '100%',
    height: 42,
    padding: '0 12px',
    borderRadius: 10,
    border: '1px solid #cbd5e1',
    fontSize: '0.875rem',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease'
  };

  const handleInputFocus = (e) => {
    e.currentTarget.style.borderColor = '#1a68ff';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26, 104, 255, 0.12)';
  };

  const handleInputBlur = (e) => {
    e.currentTarget.style.borderColor = '#cbd5e1';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Mobile-Friendly Scoped CSS */}
      <style>{`
        .auth-header {
          background-color: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          padding: 14px 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }
        .auth-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 36px 16px;
        }
        .auth-card {
          width: 100%;
          background-color: #ffffff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
          overflow: hidden;
          transition: max-width 0.2s ease;
        }
        .auth-card.mode-signup {
          max-width: 520px;
        }
        .auth-card.mode-login {
          max-width: 440px;
        }
        .auth-card-body {
          padding: 28px 28px 24px;
        }
        .auth-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .auth-quick-buttons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 8px;
        }

        /* Phone / Mobile adjustments (< 640px) */
        @media (max-width: 640px) {
          .auth-header {
            padding: 10px 14px;
          }
          .auth-header-subtitle {
            display: none !important;
          }
          .auth-header-badge span {
            display: none !important;
          }
          .auth-header-badge {
            padding: 6px 8px !important;
          }
          .auth-back-btn span {
            display: none !important;
          }
          .auth-back-btn {
            padding: 7px 9px !important;
          }
          .auth-content {
            padding: 12px 10px 28px;
            align-items: flex-start;
          }
          .auth-card,
          .auth-card.mode-signup,
          .auth-card.mode-login {
            border-radius: 16px;
            max-width: 100% !important;
            width: 100% !important;
          }
          .auth-card-body {
            padding: 18px 14px 16px;
          }
          .auth-card-title {
            font-size: 1.2rem !important;
          }
          .auth-card-desc {
            font-size: 0.78rem !important;
          }
          /* Stack all 2-column input rows into 1 full-width column on phone */
          .auth-form-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 12px !important;
          }
          /* 16px font-size prevents iOS Safari from automatically zooming in */
          .auth-input {
            font-size: 16px !important;
            height: 44px !important;
          }
          .auth-quick-buttons {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 6px !important;
          }
          .auth-quick-btn {
            flex: 1 1 calc(33.33% - 6px) !important;
            min-width: 80px !important;
            font-size: 0.72rem !important;
          }
        }

        @media (max-width: 480px) {
          .auth-header-badge {
            display: none !important;
          }
          .auth-header {
            padding: 8px 12px !important;
          }
          .auth-content {
            padding: 8px 6px 20px !important;
          }
          .auth-quick-btn {
            flex: 1 1 100% !important;
            min-width: 100% !important;
          }
        }
      `}</style>

      {/* Top Navbar */}
      <header className="auth-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {onBackToLanding && (
            <button
              onClick={onBackToLanding}
              type="button"
              className="auth-back-btn"
              title="Return to Overview"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 8,
                border: '1px solid #cbd5e1',
                backgroundColor: '#f8fafc',
                color: '#334155',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                flexShrink: 0
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#eff6ff';
                e.currentTarget.style.borderColor = '#1a68ff';
                e.currentTarget.style.color = '#1a68ff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = '#cbd5e1';
                e.currentTarget.style.color = '#334155';
              }}
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
          )}

          <div 
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: onBackToLanding ? 'pointer' : 'default' }}
            onClick={onBackToLanding || undefined}
            title={onBackToLanding ? 'Return to Home Overview' : undefined}
          >
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #1a68ff 0%, #0d47a1 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(26, 104, 255, 0.25)',
              flexShrink: 0
            }}>
              <GraduationCap size={20} strokeWidth={2.4} />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                Campus Connect
              </div>
              <div className="auth-header-subtitle">
                Official Student Peer Marketplace &amp; Community
              </div>
            </div>
          </div>
        </div>

        <div className="auth-header-badge" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          backgroundColor: '#ecfdf5',
          border: '1px solid #a7f3d0',
          color: '#059669',
          padding: '6px 14px',
          borderRadius: 20,
          fontSize: '0.775rem',
          fontWeight: 700,
          flexShrink: 0
        }}>
          <ShieldCheck size={15} />
          <span>Verified Student Network</span>
        </div>
      </header>

      {/* Main Centered Content */}
      <div className="auth-content">
        <div 
          className={`auth-card ${activeTab === 'signup' ? 'mode-signup' : 'mode-login'}`}
        >
          <div className="auth-card-body">
            
            {/* Header info */}
            <div style={{ textAlign: 'center', marginBottom: 18 }}>
              <div style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                backgroundColor: activeTab === 'signup' ? '#ecfdf5' : '#eff6ff',
                color: activeTab === 'signup' ? '#10b981' : '#1a68ff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 8
              }}>
                {activeTab === 'signup' ? <UserPlus size={22} /> : <LogIn size={22} />}
              </div>
              <h1 className="auth-card-title" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0' }}>
                {activeTab === 'signup' ? 'Create Your Student Account' : 'Log In to Campus Connect'}
              </h1>
              <p className="auth-card-desc" style={{ fontSize: '0.825rem', color: '#64748b', margin: 0 }}>
                {activeTab === 'signup' 
                  ? 'Sign up with your campus roll number & college email to begin.' 
                  : 'Enter your campus credentials to access your student account.'}
              </p>
            </div>

            {/* Segmented Tab Switcher (Log In vs Create Account) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              backgroundColor: '#f1f5f9',
              padding: 4,
              borderRadius: 12,
              marginBottom: 18,
              gap: 4
            }}>
              <button
                type="button"
                onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
                style={{
                  height: 38,
                  padding: '0 12px',
                  borderRadius: 9,
                  border: 'none',
                  backgroundColor: activeTab === 'login' ? '#ffffff' : 'transparent',
                  color: activeTab === 'login' ? '#1a68ff' : '#64748b',
                  fontWeight: activeTab === 'login' ? 700 : 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: activeTab === 'login' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <LogIn size={15} />
                <span>Log In</span>
              </button>

              <button
                type="button"
                onClick={() => { setActiveTab('signup'); setErrorMsg(''); }}
                style={{
                  height: 38,
                  padding: '0 12px',
                  borderRadius: 9,
                  border: 'none',
                  backgroundColor: activeTab === 'signup' ? '#ffffff' : 'transparent',
                  color: activeTab === 'signup' ? '#10b981' : '#64748b',
                  fontWeight: activeTab === 'signup' ? 700 : 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  boxShadow: activeTab === 'signup' ? '0 2px 6px rgba(0,0,0,0.06)' : 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <UserPlus size={15} />
                <span>Create Account</span>
              </button>
            </div>

            {/* Error Message Alert */}
            {errorMsg && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 14px',
                borderRadius: 10,
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                fontSize: '0.825rem',
                marginBottom: 16
              }}>
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success Banner */}
            {successBanner && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 14px',
                borderRadius: 10,
                backgroundColor: '#ecfdf5',
                border: '1px solid #a7f3d0',
                color: '#047857',
                fontSize: '0.825rem',
                marginBottom: 16
              }}>
                <span style={{ flexShrink: 0 }}>✅</span>
                <span>{successBanner}</span>
              </div>
            )}

            {/* ================= TAB 1: LOG IN ================= */}
            {activeTab === 'login' && (
              <form onSubmit={handleLogIn} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={labelStyle}>
                    Campus Email or Roll Number *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail 
                      size={16} 
                      style={{ 
                        position: 'absolute', 
                        left: 13, 
                        top: '50%', 
                        transform: 'translateY(-50%)', 
                        color: '#94a3b8',
                        pointerEvents: 'none'
                      }} 
                    />
                    <input
                      type="text"
                      required
                      className="auth-input"
                      placeholder="e.g. harshit.cse@campus.edu or 2023CSE0442"
                      value={loginIdentifier}
                      onChange={e => setLoginIdentifier(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={{ ...inputBaseStyle, paddingLeft: 38 }}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>
                    Account Password *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock 
                      size={16} 
                      style={{ 
                        position: 'absolute', 
                        left: 13, 
                        top: '50%', 
                        transform: 'translateY(-50%)', 
                        color: '#94a3b8',
                        pointerEvents: 'none'
                      }} 
                    />
                    <input
                      type="password"
                      required
                      className="auth-input"
                      placeholder="Enter your account password"
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={{ ...inputBaseStyle, paddingLeft: 38 }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    height: 44,
                    fontSize: '0.925rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    borderRadius: 10,
                    marginTop: 2,
                    opacity: isSubmitting ? 0.75 : 1,
                    cursor: isSubmitting ? 'wait' : 'pointer'
                  }}
                >
                  <LogIn size={18} />
                  <span>{isSubmitting ? 'Logging in...' : 'Log In to Campus Connect'}</span>
                </button>

                {/* Quick Testing Accounts */}
                <div style={{
                  backgroundColor: '#f8fafc',
                  border: '1px dashed #cbd5e1',
                  borderRadius: 12,
                  padding: '12px 14px',
                  marginTop: 2
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
                    <Sparkles size={14} color="#f59e0b" />
                    <span>Quick Testing Logins (Click to autofill):</span>
                  </div>
                  <div className="auth-quick-buttons">
                    <button
                      type="button"
                      className="auth-quick-btn"
                      onClick={() => handleFillDemo('harshit.cse@campus.edu', 'campus123')}
                      style={{
                        height: 34,
                        padding: '0 6px',
                        borderRadius: 8,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#ffffff',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#0f172a',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                    >
                      Harshit (CSE)
                    </button>
                    <button
                      type="button"
                      className="auth-quick-btn"
                      onClick={() => handleFillDemo('sneha.ece@campus.edu', 'campus123')}
                      style={{
                        height: 34,
                        padding: '0 6px',
                        borderRadius: 8,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#ffffff',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#0f172a',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                    >
                      Sneha (ECE)
                    </button>
                    <button
                      type="button"
                      className="auth-quick-btn"
                      onClick={() => handleFillDemo('aayush.cse@campus.edu', 'campus123')}
                      style={{
                        height: 34,
                        padding: '0 6px',
                        borderRadius: 8,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#ffffff',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#0f172a',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
                    >
                      Aayush (CSE)
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: 'center', fontSize: '0.825rem', color: '#64748b', marginTop: 4 }}>
                  Don't have a student account yet?{' '}
                  <span
                    style={{ color: '#1a68ff', fontWeight: 700, cursor: 'pointer' }}
                    onClick={() => {
                      setActiveTab('signup');
                      setErrorMsg('');
                    }}
                  >
                    Create Account (Sign Up) &rarr;
                  </span>
                </div>
              </form>
            )}

            {/* ================= TAB 2: SIGN UP ================= */}
            {activeTab === 'signup' && (
              <form onSubmit={handleSignUp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                
                {/* Photo Upload */}
                <div style={{
                  padding: 12,
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap'
                }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <img
                      src={uploadedAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                      alt="Student"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid #ffffff',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                      }}
                    />
                  </div>

                  <div style={{ flex: 1, minWidth: 160 }}>
                    <div style={{ fontSize: '0.825rem', fontWeight: 700, color: '#0f172a' }}>Student Profile Photo</div>
                    <div style={{
                      fontSize: '0.725rem',
                      color: '#64748b',
                      marginTop: 1,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: 220
                    }}>
                      {uploadedFileName ? `${uploadedFileName} (${uploadedFileSize})` : 'Optional • Campus photo or avatar'}
                    </div>

                    <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                          padding: '4px 10px',
                          borderRadius: 6,
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#ffffff',
                          fontSize: '0.725rem',
                          fontWeight: 600,
                          color: '#0f172a',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                      >
                        <Camera size={12} />
                        <span>Choose Photo</span>
                      </button>

                      {uploadedAvatar && (
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          style={{
                            padding: '4px 8px',
                            borderRadius: 6,
                            border: '1px solid #fecaca',
                            backgroundColor: '#fff1f2',
                            fontSize: '0.725rem',
                            fontWeight: 600,
                            color: '#e11d48',
                            cursor: 'pointer'
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Grid Row 1: Name & Student ID */}
                <div className="auth-form-grid">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      type="text"
                      required
                      className="auth-input"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Campus Roll / Student ID *</label>
                    <input
                      type="text"
                      required
                      className="auth-input"
                      placeholder="e.g. 2024CSE105"
                      value={studentId}
                      onChange={e => setStudentId(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                </div>

                {/* Grid Row 2: College Email & Phone */}
                <div className="auth-form-grid">
                  <div>
                    <label style={labelStyle}>College Email *</label>
                    <input
                      type="email"
                      required
                      className="auth-input"
                      placeholder="e.g. rahul.cse@campus.edu"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      className="auth-input"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                </div>

                {/* Grid Row 3: Password & Confirm Password */}
                <div className="auth-form-grid">
                  <div>
                    <label style={labelStyle}>Create Password *</label>
                    <input
                      type="password"
                      required
                      className="auth-input"
                      placeholder="Min 6 characters"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Confirm Password *</label>
                    <input
                      type="password"
                      required
                      className="auth-input"
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={inputBaseStyle}
                    />
                  </div>
                </div>

                {/* Grid Row 4: Department & Year */}
                <div className="auth-form-grid">
                  <div>
                    <label style={labelStyle}>Department / Branch</label>
                    <select
                      className="auth-input"
                      value={department}
                      onChange={e => setDepartment(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={{ ...inputBaseStyle, cursor: 'pointer' }}
                    >
                      <option>B.Tech Computer Science (CSE)</option>
                      <option>B.Tech Information Tech (IT)</option>
                      <option>B.Tech Electronics &amp; Comm (ECE)</option>
                      <option>B.Tech Mechanical Engg (ME)</option>
                      <option>B.Tech AI &amp; Data Science</option>
                      <option>B.Tech Civil Engineering</option>
                      <option>Other Campus Program</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Academic Year</label>
                    <select
                      className="auth-input"
                      value={year}
                      onChange={e => setYear(e.target.value)}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={{ ...inputBaseStyle, cursor: 'pointer' }}
                    >
                      <option>1st Year (Freshman)</option>
                      <option>2nd Year (Sophomore)</option>
                      <option>3rd Year (Junior)</option>
                      <option>4th Year (Senior)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    height: 44,
                    fontSize: '0.925rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    borderRadius: 10,
                    marginTop: 4,
                    opacity: isSubmitting ? 0.75 : 1,
                    cursor: isSubmitting ? 'wait' : 'pointer'
                  }}
                >
                  <UserPlus size={18} />
                  <span>{isSubmitting ? 'Creating Account...' : 'Create Account & Proceed to Log In'}</span>
                  <ArrowRight size={16} />
                </button>

                <div style={{ textAlign: 'center', fontSize: '0.825rem', color: '#64748b', marginTop: 2 }}>
                  Already registered your student account?{' '}
                  <span
                    style={{ color: '#1a68ff', fontWeight: 700, cursor: 'pointer' }}
                    onClick={() => {
                      setActiveTab('login');
                      setErrorMsg('');
                    }}
                  >
                    Log In here &rarr;
                  </span>
                </div>
              </form>
            )}

          </div>

          {/* Card Footer */}
          <div style={{
            padding: '12px 20px',
            borderTop: '1px solid #f1f5f9',
            backgroundColor: '#f8fafc',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '0.75rem',
            color: '#64748b',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={14} color="#10b981" />
              <span>Verified Campus Authentication • Secure Student Access</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
