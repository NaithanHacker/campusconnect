import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Shield, 
  RefreshCw, 
  AlertTriangle,
  Server,
  Database
} from 'lucide-react';
import { resetLocalData, getBackendStatus } from '../lib/api';

export default function SettingsView() {
  // Notification toggles
  const [notifyChat, setNotifyChat] = useState(true);
  const [notifyPriceDrops, setNotifyPriceDrops] = useState(true);
  const [notifyLostFound, setNotifyLostFound] = useState(false);
  const [backendInfo, setBackendInfo] = useState(null);

  useEffect(() => {
    getBackendStatus().then(setBackendInfo);
  }, []);

  const handleReset = () => {
    if (window.confirm('Reset all listings, reviews, and test items back to initial demo dataset?')) {
      resetLocalData();
      window.location.reload();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 840 }}>
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>Platform Settings</h2>
        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
          Configure your notifications, privacy, and campus preferences.
        </p>
      </div>

      {/* Notifications Preferences */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Bell size={18} color="#1a68ff" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>Notification Preferences</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1e293b' }}>In-Campus Chat &amp; Offers</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Receive instant alert when a peer asks about your listing</div>
            </div>
            <input
              type="checkbox"
              checked={notifyChat}
              onChange={e => setNotifyChat(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: '#1a68ff', cursor: 'pointer' }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1e293b' }}>Price Drop Alerts</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Notify me when items in my wishlist get discounted</div>
            </div>
            <input
              type="checkbox"
              checked={notifyPriceDrops}
              onChange={e => setNotifyPriceDrops(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: '#1a68ff', cursor: 'pointer' }}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1e293b' }}>Lost &amp; Found Matches</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Notify if an item matching my department or hostel is reported</div>
            </div>
            <input
              type="checkbox"
              checked={notifyLostFound}
              onChange={e => setNotifyLostFound(e.target.checked)}
              style={{ width: 18, height: 18, accentColor: '#1a68ff', cursor: 'pointer' }}
            />
          </label>
        </div>
      </div>

      {/* Privacy & Trust Card */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Shield size={18} color="#10b981" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>Campus Privacy &amp; Trust</h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, marginBottom: 12 }}>
          Your phone number and room number are only visible to logged-in students from your verified campus domain. Transactions and handovers take place strictly in designated campus safety zones (e.g. Canteen, Academic Lawn, or Main Gate Security).
        </p>
        <span style={{ fontSize: '0.75rem', color: '#059669', backgroundColor: '#ecfdf5', padding: '4px 10px', borderRadius: 999, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          ✓ In-Campus ID Verification Active
        </span>
      </div>

      {/* Backend & Database Info */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Server size={18} color="#1a68ff" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>Backend &amp; Database Architecture</h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.5, marginBottom: 14 }}>
          Campus Connect is powered by a custom Node.js &amp; Express REST API with PostgreSQL for durable campus data storage, optimized for deployment on Render.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', fontSize: '0.78rem', color: '#1d4ed8', fontWeight: 600 }}>
            <Server size={13} />
            <span>Node.js &amp; Express API ({backendInfo?.isOnline ? 'Online' : 'Standby / Local'})</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 8, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', fontSize: '0.78rem', color: '#15803d', fontWeight: 600 }}>
            <Database size={13} />
            <span>{backendInfo?.database || 'PostgreSQL Engine Ready'}</span>
          </div>
        </div>
      </div>

      {/* Reset Cache & Demo Data */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: 14, padding: 24, border: '1px solid #fee2e2' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <AlertTriangle size={18} color="#ef4444" />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#991b1b' }}>Reset Local Demo Data</h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5, marginBottom: 14 }}>
          If local data is corrupted or you want to restart with clean seed items (bicycles, books, lost bottles, reviews), you can reset the browser storage.
        </p>
        <button
          type="button"
          onClick={handleReset}
          style={{
            backgroundColor: '#fff1f2',
            color: '#e11d48',
            border: '1px solid #fecdd3',
            padding: '8px 16px',
            borderRadius: 8,
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 6
          }}
        >
          <RefreshCw size={14} />
          <span>Reset Demo Store to Default</span>
        </button>
      </div>
    </div>
  );
}
