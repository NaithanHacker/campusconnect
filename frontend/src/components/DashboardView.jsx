import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Store, 
  Search, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  Flag, 
  X, 
  Check, 
  AlertTriangle,
  Sparkles,
  ArrowUpRight 
} from 'lucide-react';
import { getLostAndFound, getFeedback } from '../lib/api';
import { formatFeedbackTime } from '../utils/formatTime';

export default function DashboardView({ 
  currentUser, 
  listings = [],
  onNavigateToTab, 
  onOpenCreateListing, 
  onOpenReportLost, 
  onOpenReportFound, 
  onShowToast,
  onClickReportedItem 
}) {
  // Modal for "Report an Issue"
  const [isReportIssueOpen, setIsReportIssueOpen] = useState(false);
  const [issueCategory, setIssueCategory] = useState('Campus Facility');
  const [issueLocation, setIssueLocation] = useState('Hostel Block C');
  const [issueDescription, setIssueDescription] = useState('');
  const [issueSubmitted, setIssueSubmitted] = useState(false);

  // Live state for Lost & Found and Feedback
  const [lafItems, setLafItems] = useState([]);
  const [feedbackItems, setFeedbackItems] = useState([]);

  const loadLiveStats = async () => {
    try {
      const [lafRes, fbRes] = await Promise.all([
        getLostAndFound(),
        getFeedback()
      ]);
      if (lafRes?.data) setLafItems(lafRes.data);
      if (fbRes?.data) setFeedbackItems(fbRes.data);
    } catch (e) {
      console.warn('Dashboard live stats fetch error:', e);
    }
  };

  useEffect(() => {
    loadLiveStats();

    const handleUpdate = () => loadLiveStats();
    window.addEventListener('campus_laf_updated', handleUpdate);
    window.addEventListener('campus_feedback_updated', handleUpdate);
    window.addEventListener('campus_listings_updated', handleUpdate);

    return () => {
      window.removeEventListener('campus_laf_updated', handleUpdate);
      window.removeEventListener('campus_feedback_updated', handleUpdate);
      window.removeEventListener('campus_listings_updated', handleUpdate);
    };
  }, [currentUser]);

  // Check if an item belongs to current user
  const checkIsMyReport = (item) => {
    if (!currentUser || !item) return false;
    const myName = (currentUser.name || '').toLowerCase().trim();
    const myId = (currentUser.id || '').toLowerCase().trim();
    const contactStr = (item.contact || '').toLowerCase().trim();
    const creatorId = (item.creator_id || '').toLowerCase().trim();
    const creatorName = (item.creator_name || '').toLowerCase().trim();

    return (
      (creatorId && creatorId === myId) ||
      (myName && contactStr.includes(myName)) ||
      (myName && creatorName && creatorName.includes(myName)) ||
      (currentUser.studentId && contactStr.includes(currentUser.studentId.toLowerCase()))
    );
  };

  // 1. My Marketplace Listings
  const myMarketplaceListings = (listings || []).filter(item =>
    item.seller_name && currentUser?.name && (
      item.seller_name.toLowerCase().trim() === currentUser.name.toLowerCase().trim() ||
      item.seller_name.toLowerCase().includes(currentUser.name.toLowerCase().trim())
    )
  );
  const myListings = myMarketplaceListings;

  // 2. My Feedback
  const myFeedback = feedbackItems.filter(f =>
    (currentUser?.id && f.author_id === currentUser.id) ||
    (currentUser?.studentId && f.author_studentId === currentUser.studentId) ||
    (currentUser?.name && f.author_name?.toLowerCase().trim() === currentUser.name.toLowerCase().trim())
  );

  // 3. My Lost & Found reports
  const myLostItems = lafItems.filter(item => checkIsMyReport(item) && item.type === 'Lost');
  const myFoundReportedItems = lafItems.filter(item => checkIsMyReport(item) && item.type === 'Found');
  const myReportedItems = lafItems.filter(item => checkIsMyReport(item));

  // 4. Total items listed = Found items + Lost items (+ Marketplace listings)
  const totalItemsListed = myFoundReportedItems.length + myLostItems.length + myMarketplaceListings.length;

  // 5. My Resolved / Found items
  const myResolvedItems = lafItems.filter(item => checkIsMyReport(item) && item.status === 'Found');
  const myFoundItems = myResolvedItems;

  const handleIssueSubmit = (e) => {
    e.preventDefault();
    if (!issueDescription.trim()) return;

    setIssueSubmitted(true);
    if (onShowToast) {
      onShowToast('Issue submitted to Campus Proctor & Maintenance Office.');
    }

    setTimeout(() => {
      setIssueSubmitted(false);
      setIssueDescription('');
      setIsReportIssueOpen(false);
    }, 2000);
  };

  // Recently reported items matching the screenshot with full details
  const recentlyReported = [
    {
      id: 'rep-1',
      title: 'Blue Water Bottle',
      type: 'Lost',
      category: 'Bottles & Flasks',
      date: 'Aug 30',
      image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      location: 'Academic Block Lawn (Bench 4)',
      contact: 'Harshit (Room 304, Hostel C - Ph: +91 98765 43210)',
      description: 'Metallic royal blue Milton Thermosteel 1000ml vacuum insulated bottle. Features a silver leak-proof screw cap with carry handle. Has a slight dent near the bottom rim and a holographic GitHub Octocat sticker on the side.',
      reward: 'Free Canteen Coffee / ₹150',
      status: 'Active'
    },
    {
      id: 'rep-2',
      title: 'Black Wallet',
      type: 'Found',
      category: 'Wallets & Cards',
      date: 'Aug 29',
      image_url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80',
      location: 'Main Canteen Counter',
      contact: 'Canteen Supervisor Desk (Handed to Mr. Verma)',
      description: 'Found a genuine black bifold leather wallet by Wildhorn near billing counter 2. Contains a student bus pass, State Bank of India debit card under the name "Aditya K.", college gate pass, ₹380 cash, and passport-size photos.',
      status: 'Active'
    },
    {
      id: 'rep-3',
      title: 'ID Card (Rahul S.)',
      type: 'Found',
      category: 'College IDs & Cards',
      date: 'Aug 28',
      image_url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80',
      location: 'Central Library 1st Floor',
      contact: 'Library Helpdesk (Counter 1)',
      description: 'Official University Student ID card found on silent reading desk 12. Student Name: Rahul Sharma, Branch: 2nd Year B.Tech Electronics & Comm, Roll No: 2023ECE0118. Handed over to Chief Librarian desk.',
      status: 'Active'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Upper Layout: Left Main Column + Right Quick Actions Column */}
      <div className="dashboard-main-grid">
        
        {/* Left / Center Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* Welcome Banner */}
          <div style={{
            position: 'relative',
            borderRadius: 14,
            overflow: 'hidden',
            minHeight: 168,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#0f172a',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
          }}>
            <img
              src="/campus-banner.jpg"
              alt="Campus Building"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 58%'
              }}
            />
            {/* Dark gradient overlay matching reference */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.52) 45%, rgba(15, 23, 42, 0.1) 85%, transparent 100%)'
            }} />

            <div style={{ position: 'relative', zIndex: 2, padding: '26px 32px' }}>
              <div style={{ fontSize: '0.925rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
                Welcome back,
              </div>
              <h1 style={{
                fontSize: '1.9rem',
                fontWeight: 800,
                color: '#ffffff',
                margin: '2px 0 6px',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 8px rgba(0,0,0,0.4)'
              }}>
                {currentUser?.name || 'Student'}!
              </h1>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.9)', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                Connect. Contribute. Keep our campus better together.
              </p>
            </div>
          </div>

          {/* 4 Feature Cards */}
          <div className="dashboard-features-grid">
            {/* Card 1: Give Feedback */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: '18px 16px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
            }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: '#eff6ff',
                color: '#1a68ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 2
              }}>
                <MessageSquare size={19} />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>Give Feedback</h3>
              <p style={{ fontSize: '0.775rem', color: '#64748b', lineHeight: 1.4, minHeight: 34 }}>
                Share your suggestions or report campus issues.
              </p>
              <button
                onClick={() => onNavigateToTab('feedback')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#1a68ff',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 'auto',
                  textAlign: 'left'
                }}
              >
                <span>Give Feedback</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 2: Campus Marketplace */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: '18px 16px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
            }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: '#ecfdf5',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 2
              }}>
                <Store size={19} />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>Campus Marketplace</h3>
              <p style={{ fontSize: '0.775rem', color: '#64748b', lineHeight: 1.4, minHeight: 34 }}>
                Buy, sell or exchange with fellow students.
              </p>
              <button
                onClick={() => onNavigateToTab('marketplace')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#059669',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 'auto',
                  textAlign: 'left'
                }}
              >
                <span>Browse Listings</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 3: Lost & Found */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: '18px 16px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
            }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: '#fef3c7',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 2
              }}>
                <Search size={19} />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>Lost &amp; Found</h3>
              <p style={{ fontSize: '0.775rem', color: '#64748b', lineHeight: 1.4, minHeight: 34 }}>
                Report a lost item or help someone find theirs.
              </p>
              <button
                onClick={() => onNavigateToTab('lost_found')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#d97706',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 'auto',
                  textAlign: 'left'
                }}
              >
                <span>Report / Browse</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 4: Connect with Peers */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 12,
              padding: '18px 16px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
            }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: '#f3e8ff',
                color: '#9333ea',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 2
              }}>
                <Users size={19} />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>Connect with Peers</h3>
              <p style={{ fontSize: '0.775rem', color: '#64748b', lineHeight: 1.4, minHeight: 34 }}>
                A safer and trusted campus community.
              </p>
              <button
                onClick={() => onNavigateToTab('profile')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#7c3aed',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  marginTop: 'auto',
                  textAlign: 'left'
                }}
              >
                <span>View Profile</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Row with Your Activity & Recent Activity */}
          <div className="dashboard-activity-split">
            
            {/* Left Card: Your Activity */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 16,
              padding: '20px 22px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.2)'
                    }}></div>
                    <h3 style={{ fontSize: '0.975rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Your Activity</h3>
                  </div>
                  <button
                    onClick={() => onNavigateToTab('profile')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#1a68ff',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    <span>View all</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>

                {/* 2x2 Grid Tiles dynamic with latest user metrics */}
                <div className="dashboard-tiles-grid">
                  {/* Tile 1: Items Listed = Found + Lost */}
                  <div 
                    onClick={() => onNavigateToTab(myMarketplaceListings.length > 0 ? 'profile' : 'lost_found')}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#f8fafc',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#f0fdf4';
                      e.currentTarget.style.borderColor = '#86efac';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    title="Items Listed = Found items + Lost items (+ Marketplace)"
                  >
                    <div style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: '#ecfdf5',
                      color: '#10b981',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Store size={18} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
                          {totalItemsListed}
                        </span>
                        <span style={{ fontSize: '0.625rem', fontWeight: 800, color: '#059669', backgroundColor: '#d1fae5', padding: '1px 5px', borderRadius: 4 }}>
                          FOUND + LOST
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginTop: 2 }}>
                        Items Listed
                      </div>
                      <div style={{ fontSize: '0.675rem', color: '#64748b', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {myLostItems.length} Lost • {myFoundReportedItems.length} Found {myMarketplaceListings.length > 0 ? `• ${myMarketplaceListings.length} Shop` : ''}
                      </div>
                    </div>
                  </div>

                  {/* Tile 2: Lost Items Reported */}
                  <div 
                    onClick={() => onNavigateToTab('lost_found')}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#f8fafc',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#fef2f2';
                      e.currentTarget.style.borderColor = '#fca5a5';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    title="Click to view your Lost item reports"
                  >
                    <div style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: '#fef2f2',
                      color: '#ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Search size={18} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
                        {myLostItems.length}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginTop: 2 }}>
                        Lost Reported
                      </div>
                      <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 1 }}>
                        {myLostItems.length === 1 ? '1 missing item' : `${myLostItems.length} missing items`}
                      </div>
                    </div>
                  </div>

                  {/* Tile 3: Found & Received */}
                  <div 
                    onClick={() => onNavigateToTab('lost_found')}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#f8fafc',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#ecfdf5';
                      e.currentTarget.style.borderColor = '#86efac';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    title="Click to view Found & Recovered items"
                  >
                    <div style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: '#ecfdf5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <CheckCircle2 size={18} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
                        {myFoundReportedItems.length + myResolvedItems.length}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginTop: 2 }}>
                        Found / Received
                      </div>
                      <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 1 }}>
                        {myFoundReportedItems.length} found • {myResolvedItems.length} received
                      </div>
                    </div>
                  </div>

                  {/* Tile 4: Feedback Given */}
                  <div 
                    onClick={() => onNavigateToTab('feedback')}
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#f8fafc',
                      border: '1.5px solid #e2e8f0',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#eff6ff';
                      e.currentTarget.style.borderColor = '#93c5fd';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    title="Click to view campus feedback"
                  >
                    <div style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      backgroundColor: '#eff6ff',
                      color: '#1a68ff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <MessageSquare size={18} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>
                        {myFeedback.length}
                      </div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', marginTop: 2 }}>
                        Feedback Given
                      </div>
                      <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 1 }}>
                        {myFeedback.length === 1 ? '1 review posted' : `${myFeedback.length} reviews posted`}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Contribution Pill */}
              <div style={{
                marginTop: 14,
                padding: '9px 14px',
                backgroundColor: '#f8fafc',
                borderRadius: 10,
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} color="#1a68ff" />
                  <span style={{ fontSize: '0.775rem', fontWeight: 600, color: '#334155' }}>
                    Active Campus Contributor
                  </span>
                </div>
                <span style={{
                  fontSize: '0.725rem',
                  fontWeight: 700,
                  color: '#1a68ff',
                  backgroundColor: '#eff6ff',
                  padding: '2px 8px',
                  borderRadius: 20
                }}>
                  {totalItemsListed + myFeedback.length} Total Activities
                </span>
              </div>
            </div>

            {/* Right Card: Recent Activity */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 14,
              padding: 20,
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>Recent Activity</h3>
                <button
                  onClick={() => onNavigateToTab('profile')}
                  style={{ background: 'none', border: 'none', color: '#1a68ff', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
                >
                  View all
                </button>
              </div>

              {/* Dynamic Activity List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(() => {
                  const itemsList = [];

                  // User's own listings
                  (myMarketplaceListings || []).forEach(item => {
                    itemsList.push({
                      id: `act-list-${item.id}`,
                      icon: Store,
                      bgColor: '#ecfdf5',
                      color: '#10b981',
                      title: `You listed "${item.title}" on Campus Marketplace`,
                      time: item.date || 'Recent'
                    });
                  });

                  // User's own reports
                  (myReportedItems || []).forEach(item => {
                    itemsList.push({
                      id: `act-rep-${item.id}`,
                      icon: item.status === 'Found' ? CheckCircle2 : Search,
                      bgColor: item.status === 'Found' ? '#ecfdf5' : '#fefce8',
                      color: item.status === 'Found' ? '#10b981' : '#ca8a04',
                      title: item.status === 'Found'
                        ? `Your ${item.type.toLowerCase()} item "${item.title}" was marked as received!`
                        : `You reported ${item.type.toLowerCase()} item "${item.title}"`,
                      time: item.date || 'Recent'
                    });
                  });

                  // User's feedback
                  (myFeedback || []).forEach(fb => {
                    itemsList.push({
                      id: `act-fb-${fb.id}`,
                      icon: MessageSquare,
                      bgColor: '#eff6ff',
                      color: '#1a68ff',
                      title: `Your feedback "${fb.comment?.slice(0, 32)}${fb.comment?.length > 32 ? '...' : ''}" was submitted`,
                      time: formatFeedbackTime(fb)
                    });
                  });

                  // Platform campus community feed to ensure always active items
                  const campusFeed = [
                    {
                      id: 'feed-1',
                      icon: Store,
                      bgColor: '#ecfdf5',
                      color: '#10b981',
                      title: 'New campus item listed: "Calculus Textbook" by Aman',
                      time: '2 hours ago'
                    },
                    {
                      id: 'feed-2',
                      icon: Search,
                      bgColor: '#fef2f2',
                      color: '#ef4444',
                      title: 'A lost item "Blue Water Bottle" reported near Academic Block',
                      time: '4 hours ago'
                    },
                    {
                      id: 'feed-3',
                      icon: MessageSquare,
                      bgColor: '#eff6ff',
                      color: '#1a68ff',
                      title: 'Campus proctor reviewed feedback on library seating expansion',
                      time: '6 hours ago'
                    },
                    {
                      id: 'feed-4',
                      icon: Store,
                      bgColor: '#ecfdf5',
                      color: '#10b981',
                      title: 'New campus item listed: "Casio Scientific Calculator FX-991EX"',
                      time: '8 hours ago'
                    },
                    {
                      id: 'feed-5',
                      icon: CheckCircle2,
                      bgColor: '#ecfdf5',
                      color: '#10b981',
                      title: 'Lost Wildhorn Black Leather Wallet returned to owner at Canteen',
                      time: '1 day ago'
                    }
                  ];

                  const activitiesToShow = [...itemsList, ...campusFeed].slice(0, 5);

                  return activitiesToShow.map(act => {
                    const IconComp = act.icon;
                    return (
                      <div key={act.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <div style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          backgroundColor: act.bgColor,
                          color: act.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: 1
                        }}>
                          <IconComp size={13} />
                        </div>
                        <div>
                          <div style={{ fontSize: '0.785rem', color: '#1e293b', fontWeight: 500 }}>
                            {act.title}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 1 }}>{act.time}</div>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (Campus Updates REMOVED as requested!) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          
          {/* Quick Actions Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 14,
            padding: 20,
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
          }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: 12 }}>
              Quick Actions
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {/* Button 1: Give Campus Feedback */}
              <button
                onClick={() => onNavigateToTab('feedback')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#eff6ff',
                  border: '1px solid #dbeafe',
                  color: '#1a68ff',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  transition: 'background-color 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e0edff'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#eff6ff'}
              >
                <MessageSquare size={16} color="#1a68ff" />
                <span>Give Campus Feedback</span>
              </button>

              {/* Button 2: List an Item for Sale */}
              <button
                onClick={onOpenCreateListing}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  color: '#16a34a',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  transition: 'background-color 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#dcfce7'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#f0fdf4'}
              >
                <Store size={16} color="#16a34a" />
                <span>List an Item for Sale</span>
              </button>

              {/* Button 3: Report a Lost Item */}
              <button
                onClick={onOpenReportLost}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#fefce8',
                  border: '1px solid #fef08a',
                  color: '#ca8a04',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  transition: 'background-color 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef9c3'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fefce8'}
              >
                <Search size={16} color="#ca8a04" />
                <span>Report a Lost Item</span>
              </button>

              {/* Button 4: Report a Found Item */}
              <button
                onClick={onOpenReportFound}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#fff7ed',
                  border: '1px solid #ffedd5',
                  color: '#c2410c',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  transition: 'background-color 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#ffedd5'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff7ed'}
              >
                <CheckCircle2 size={16} color="#c2410c" />
                <span>Report a Found Item</span>
              </button>
            </div>
          </div>

          {/* Need Help? Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 14,
            padding: 20,
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Shield size={17} color="#475569" />
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>Need Help?</h3>
            </div>
            <p style={{ fontSize: '0.775rem', color: '#64748b', lineHeight: 1.45, marginBottom: 12 }}>
              Keep the campus community safe and respectful. Report any misuse.
            </p>
            <button
              onClick={() => setIsReportIssueOpen(true)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 8,
                backgroundColor: '#fff1f2',
                border: '1px solid #fecdd3',
                color: '#e11d48',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6
              }}
            >
              <Flag size={14} />
              <span>Report an Issue</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Recently Reported Items (Featured Listings REMOVED as requested!) */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 20,
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
            Recently Reported Items
          </h3>
          <button
            onClick={() => onNavigateToTab('lost_found')}
            style={{ background: 'none', border: 'none', color: '#1a68ff', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
          >
            View all
          </button>
        </div>

        <div className="dashboard-items-grid">
          {((lafItems && lafItems.length > 0) ? lafItems.slice(0, 3) : recentlyReported).map(item => (
            <div
              key={item.id}
              onClick={() => {
                if (onClickReportedItem) onClickReportedItem(item);
                else onNavigateToTab('lost_found');
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px',
                borderRadius: 10,
                border: '1px solid #f1f5f9',
                backgroundColor: '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = '#f8fafc';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#f1f5f9';
              }}
            >
              <img
                src={item.image_url || item.image}
                alt={item.title}
                style={{ width: 68, height: 60, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.title}
                </span>
                <span style={{ fontSize: '0.725rem', color: '#64748b' }}>
                  <strong style={{ color: item.type === 'Lost' ? '#ef4444' : '#10b981' }}>{item.type}</strong>
                  {' • '}
                  {item.date}
                </span>
                {item.description && (
                  <p style={{
                    fontSize: '0.7rem',
                    color: '#64748b',
                    margin: 0,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report an Issue Modal */}
      {isReportIssueOpen && (
        <div className="modal-overlay" onClick={() => setIsReportIssueOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={18} color="#e11d48" />
                <h3 className="modal-title" style={{ fontSize: '1.1rem' }}>Report Campus Issue or Misuse</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setIsReportIssueOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {issueSubmitted ? (
              <div style={{ padding: 28, textAlign: 'center' }}>
                <CheckCircle2 size={44} color="#10b981" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Issue Reported</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 6 }}>
                  Thank you for helping keep our campus safe and clean. The report has been logged.
                </p>
              </div>
            ) : (
              <form onSubmit={handleIssueSubmit}>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={issueCategory}
                      onChange={e => setIssueCategory(e.target.value)}
                    >
                      <option value="Campus Facility">Campus Facility / Infrastructure</option>
                      <option value="Wi-Fi / Network">Wi-Fi &amp; Internet Issue</option>
                      <option value="Hostel Maintenance">Hostel Water / Electricity</option>
                      <option value="Marketplace Misuse">Marketplace Spam / Suspicious Listing</option>
                      <option value="Library Seating">Library Seating &amp; Noise</option>
                      <option value="Other">Other Campus Concern</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Location in Campus</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Central Library 2nd Floor, Hostel Block C Room 304"
                      value={issueLocation}
                      onChange={e => setIssueLocation(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Describe the Issue</label>
                    <textarea
                      className="form-textarea"
                      rows={3}
                      placeholder="Please explain the problem so the campus committee can review it..."
                      value={issueDescription}
                      onChange={e => setIssueDescription(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setIsReportIssueOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" style={{ width: 'auto', backgroundColor: '#e11d48' }}>
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
