import React from 'react';
import { 
  Home, 
  MessageSquare, 
  Store, 
  SearchCheck, 
  User, 
  Settings 
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'marketplace', label: 'Marketplace', icon: Store },
    { id: 'lost_found', label: 'Lost & Found', icon: SearchCheck },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="left-sidebar">
      {navItems.map(item => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <IconComponent size={19} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
