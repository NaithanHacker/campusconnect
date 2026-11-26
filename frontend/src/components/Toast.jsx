import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 28,
      zIndex: 200,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      backgroundColor: '#0f172a',
      color: '#ffffff',
      padding: '12px 20px',
      borderRadius: 10,
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
      animation: 'slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <CheckCircle2 size={18} color="#10b981" />
      <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: '#94a3b8',
          cursor: 'pointer',
          padding: 2,
          marginLeft: 8,
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <X size={15} />
      </button>
    </div>
  );
}
