import React, { useState } from 'react';
import { 
  GraduationCap, 
  Bell, 
  LogIn 
} from 'lucide-react';

export default function Navbar({ 
  currentUser,
  onNavigateToProfile,
  onOpenChat,
  onOpenAuthModal,
  onLogout,
  onShowToast 
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Sneha K. sent an inquiry',
      subtitle: 'Regarding "Engineering Mathematics (Textbook)"',
      time: '15m ago',
      unread: true
    },
    {
      id: 2,
      title: 'Price Drop Alert',
      subtitle: 'Casio FX-991EX Calculator dropped to ₹600',
      time: '2h ago',
      unread: true
    },
    {
      id: 3,
      title: 'Item Saved',
      subtitle: '2 students added your listing to wishlist',
      time: '1d ago',
      unread: false
    }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    if (onShowToast) onShowToast('All notifications marked as read');
  };

  return (
    <header className="navbar">
      {/* Brand matching reference */}
      <div className="nav-brand" onClick={() => window.location.reload()} title="Campus Connect Home">
        <div className="brand-icon">
          <GraduationCap size={24} strokeWidth={2.2} />
        </div>
        <span className="brand-title">Campus Connect</span>
      </div>



      {/* Right Controls */}
      <div className="nav-actions">
        {/* Notifications Bell with Red Indicator matching screenshot */}
        <div style={{ position: 'relative' }}>
          <button 
            className="nav-icon-btn" 
            title="Campus Alerts"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="notification-indicator"></span>
          </button>

          {showNotifications && (
            <div className="notification-menu">
              <div className="notification-header">
                <span>Campus Alerts</span>
                {unreadCount > 0 && (
                  <span 
                    style={{ fontSize: '0.75rem', color: '#1a68ff', cursor: 'pointer', fontWeight: 600 }}
                    onClick={handleMarkAllRead}
                  >
                    Mark all read
                  </span>
                )}
              </div>
              <div>
                {notifications.map(n => (
                  <div 
                    key={n.id} 
                    className="notification-item"
                    style={{ backgroundColor: n.unread ? '#f8faff' : '#ffffff', cursor: 'pointer' }}
                    onClick={() => {
                      if (n.title.includes('inquiry') && onOpenChat) {
                        setShowNotifications(false);
                        onOpenChat();
                      }
                    }}
                  >
                    <div style={{ fontWeight: n.unread ? 700 : 500, color: '#0f172a' }}>{n.title}</div>
                    <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: 2 }}>{n.subtitle}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.7rem', marginTop: 4 }}>{n.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Account Section: Profile chip */}
        {currentUser ? (
          <div 
            className="user-chip" 
            onClick={onNavigateToProfile}
            title={`View ${currentUser?.name || 'Student'}'s Profile`}
          >
            <img 
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"} 
              alt={currentUser?.name || "Student"} 
              className="user-avatar" 
            />
            <div className="user-info">
              <span className="user-name">{currentUser?.name || 'Student'}</span>
              <span className="user-dept">{currentUser?.department || 'B.Tech Student'}</span>
            </div>
          </div>
        ) : (
          <button 
            className="btn-primary"
            onClick={onOpenAuthModal}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 16px',
              borderRadius: 20,
              fontSize: '0.8rem',
              fontWeight: 700,
              width: 'auto'
            }}
          >
            <LogIn size={15} />
            <span>Sign Up / Log In</span>
          </button>
        )}
      </div>
    </header>
  );
}
