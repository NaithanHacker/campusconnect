import React from 'react';
import { X, ShieldCheck, QrCode, Download, Printer, GraduationCap, CheckCircle2 } from 'lucide-react';

export default function StudentIdCardModal({ isOpen, onClose, currentUser }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={20} color="#10b981" />
            <h3 className="modal-title" style={{ fontSize: '1.15rem' }}>Digital Campus ID Pass</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body" style={{ alignItems: 'center', padding: '24px 20px' }}>
          {/* Realistic Student ID Card */}
          <div style={{
            width: '100%',
            maxWidth: 380,
            borderRadius: 16,
            background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
            color: '#ffffff',
            overflow: 'hidden',
            boxShadow: '0 20px 30px -10px rgba(15, 23, 42, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            position: 'relative'
          }}>
            {/* Top university header */}
            <div style={{
              background: 'linear-gradient(90deg, #1e3a8a 0%, #1a68ff 100%)',
              padding: '14px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid #38bdf8'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <GraduationCap size={22} color="#ffffff" />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.04em' }}>CAMPUS UNIVERSITY</div>
                  <div style={{ fontSize: '0.65rem', color: '#bfdbfe', letterSpacing: '0.08em', textTransform: 'uppercase' }}>STUDENT IDENTITY PASS</div>
                </div>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 800, backgroundColor: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: 999 }}>
                2023–27
              </span>
            </div>

            {/* Card Body */}
            <div style={{ padding: '20px 18px', display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  style={{
                    width: 90,
                    height: 105,
                    borderRadius: 10,
                    objectFit: 'cover',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: -6,
                  right: -6,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #0f172a'
                }}>
                  <ShieldCheck size={14} color="#ffffff" />
                </div>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  STUDENT NAME
                </span>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
                  {currentUser.name}
                </div>

                <div style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 700 }}>
                  {currentUser.department} ({currentUser.year})
                </div>

                <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginTop: 4 }}>
                  <span style={{ color: '#94a3b8' }}>Roll No: </span>
                  <strong style={{ color: '#f8fafc' }}>{currentUser.studentId}</strong>
                </div>

                <div style={{ fontSize: '0.725rem', color: '#cbd5e1' }}>
                  <span style={{ color: '#94a3b8' }}>Hostel: </span>
                  {currentUser.hostel} {currentUser.room ? `(${currentUser.room})` : ''}
                </div>
              </div>
            </div>

            {/* Bottom Bar with QR code & Barcode */}
            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.35)',
              padding: '12px 18px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#10b981', fontSize: '0.75rem', fontWeight: 700 }}>
                  <CheckCircle2 size={14} /> Campus Verified Peer
                </div>
                <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: 2 }}>
                  Valid for all campus dorm trades
                </div>
              </div>

              <div style={{
                backgroundColor: '#ffffff',
                padding: 4,
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <QrCode size={34} color="#0f172a" />
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            Show this digital pass to peers during campus pickups
          </span>
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
