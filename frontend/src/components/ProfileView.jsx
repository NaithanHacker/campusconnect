import React, { useState, useEffect } from 'react';
import {
  User,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Mail,
  MapPin,
  GraduationCap,
  Edit3,
  IdCard,
  Share2,
  Star,
  Zap,
  Leaf,
  CheckCircle2,
  DollarSign,
  MessageSquare,
  Clock,
  Phone,
  Send,
  Trash2,
  Tag,
  Check,
  ExternalLink,
  LogOut,
  Search
} from 'lucide-react';
import { getLostAndFound } from '../lib/api';
import ProductCard from './ProductCard';
import EditProfileModal from './EditProfileModal';
import StudentIdCardModal from './StudentIdCardModal';

export default function ProfileView({
  currentUser,
  setCurrentUser,
  listings,
  onWishlistToggle,
  onClickItem,
  onDeleteListing,
  onShowToast,
  onLogout
}) {
  const [profileTab, setProfileTab] = useState('active_listings');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isIdModalOpen, setIsIdModalOpen] = useState(false);

  // Messages / Inquiries state
  const [inquiries, setInquiries] = useState(currentUser.inquiries || []);
  const [replyText, setReplyText] = useState({});
  const [replySent, setReplySent] = useState({});

  // Marketplace listings for current user
  const myMarketplaceListings = listings.filter(item =>
    item.seller_name && currentUser?.name && (
      item.seller_name.toLowerCase().trim() === currentUser.name.toLowerCase().trim() ||
      item.seller_name.toLowerCase().includes(currentUser.name.toLowerCase().trim())
    )
  );
  const myItems = myMarketplaceListings;

  const wishlistedItems = listings.filter(item => item.is_wishlisted);

  // Lost & Found reported items for current user
  const [myReportedItems, setMyReportedItems] = useState([]);
  const [activeListingFilter, setActiveListingFilter] = useState('all');

  // Breakdown metrics - strictly synced with Dashboard
  const myLostItems = myReportedItems.filter(item => item.type === 'Lost');
  const myFoundReportedItems = myReportedItems.filter(item => item.type === 'Found');
  const myResolvedItems = myReportedItems.filter(item => item.status === 'Found');

  // Total Items Listed = Found items + Lost items + Marketplace items
  const totalItemsListed = myFoundReportedItems.length + myLostItems.length + myMarketplaceListings.length;

  useEffect(() => {
    const loadReports = async () => {
      const res = await getLostAndFound();
      if (res?.data && currentUser) {
        const filtered = res.data.filter(item => {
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
        });
        setMyReportedItems(filtered);
      }
    };
    loadReports();

    const handleLafUpdate = () => loadReports();
    window.addEventListener('campus_laf_updated', handleLafUpdate);
    return () => window.removeEventListener('campus_laf_updated', handleLafUpdate);
  }, [currentUser]);

  const handleShareProfile = () => {
    navigator.clipboard.writeText(window.location.origin + '/?student=' + currentUser.studentId);
    if (onShowToast) {
      onShowToast('Profile link copied to clipboard!');
    } else {
      alert('Profile link copied to clipboard!');
    }
  };

  const handleSendReply = (inqId) => {
    const text = replyText[inqId];
    if (!text || !text.trim()) return;

    setReplySent(prev => ({ ...prev, [inqId]: true }));
    setReplyText(prev => ({ ...prev, [inqId]: '' }));
    setTimeout(() => {
      setReplySent(prev => ({ ...prev, [inqId]: false }));
    }, 3000);

    if (onShowToast) {
      onShowToast('Inquiry reply sent to student!');
    }
  };

  const handleSaveProfile = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('campus_current_user', JSON.stringify(updatedUser));
    if (onShowToast) {
      onShowToast('Student profile updated successfully!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Profile Card Header */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 16,
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)'
      }}>
        {/* Cover Banner */}
        <div style={{
          height: 140,
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #38bdf8 100%)',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: 14,
            right: 18,
            display: 'flex',
            gap: 8
          }}>
            <button
              onClick={() => setIsIdModalOpen(true)}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#ffffff',
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6
              }}
            >
              <IdCard size={15} />
              <span>Digital Campus Pass</span>
            </button>

            <button
              onClick={handleShareProfile}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                color: '#ffffff',
                padding: '6px 12px',
                borderRadius: 20,
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6
              }}
              title="Share Profile Link"
            >
              <Share2 size={15} />
            </button>
          </div>
        </div>

        {/* Profile Info Row */}
        <div style={{ padding: '0 28px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: -46 }}>
            <div style={{ position: 'relative' }}>
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '4px solid #ffffff',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.12)'
                }}
              />
              <span style={{
                position: 'absolute',
                bottom: 4,
                right: 4,
                width: 22,
                height: 22,
                borderRadius: '50%',
                backgroundColor: '#10b981',
                border: '3px solid #ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }} title="Online on Campus">
                <Check size={11} strokeWidth={3} />
              </span>
            </div>

            <div style={{ marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
                  {currentUser.name}
                </h1>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  backgroundColor: '#ecfdf5',
                  color: '#059669',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 999,
                  border: '1px solid #a7f3d0'
                }}>
                  <ShieldCheck size={14} /> Campus Verified Student
                </span>
              </div>
              <p style={{ color: '#64748b', fontSize: '0.875rem', marginTop: 2 }}>
                {currentUser.department} • {currentUser.year} • Roll ID: <strong>{currentUser.studentId}</strong>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="btn-primary"
              onClick={() => setIsEditModalOpen(true)}
              style={{ width: 'auto', padding: '9px 18px', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Edit3 size={15} />
              <span>Edit Profile</span>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                style={{
                  backgroundColor: '#fff1f2',
                  color: '#e11d48',
                  border: '1px solid #fee2e2',
                  borderRadius: 8,
                  padding: '9px 16px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
                title="Log Out of account"
              >
                <LogOut size={15} />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Bio & Details */}
        <div style={{ padding: '0 28px 18px' }}>
          <p style={{
            fontSize: '0.875rem',
            color: '#334155',
            backgroundColor: '#f8fafc',
            padding: '12px 16px',
            borderRadius: 10,
            border: '1px solid #e2e8f0',
            lineHeight: 1.5
          }}>
            {currentUser.bio}
          </p>
        </div>
      </div>

      {/* Metrics Counter Strip - strictly synced with Dashboard Your Activity */}
      <div className="profile-metrics-strip" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 14
      }}>
        <div style={{ backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#64748b' }}>Items Listed</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2 }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{totalItemsListed}</span>
            <span style={{ fontSize: '0.625rem', fontWeight: 800, color: '#059669', backgroundColor: '#d1fae5', padding: '1px 5px', borderRadius: 4 }}>
              FOUND + LOST
            </span>
          </div>
          <div style={{ fontSize: '0.675rem', color: '#64748b', marginTop: 3 }}>
            {myLostItems.length} Lost • {myFoundReportedItems.length} Found {myMarketplaceListings.length > 0 ? `• ${myMarketplaceListings.length} Shop` : ''}
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#64748b' }}>Lost Reported</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ef4444', marginTop: 2 }}>{myLostItems.length}</div>
          <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 3 }}>
            {myLostItems.length === 1 ? '1 missing item' : `${myLostItems.length} missing items`}
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#64748b' }}>Found / Received</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#059669', marginTop: 2 }}>
            {myFoundReportedItems.length + myResolvedItems.length}
          </div>
          <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 3 }}>
            {myFoundReportedItems.length} found • {myResolvedItems.length} received
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#64748b' }}>Saved in Wishlist</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1a68ff', marginTop: 2 }}>{wishlistedItems.length}</div>
          <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 3 }}>
            {wishlistedItems.length} bookmarked
          </div>
        </div>

        <div style={{ backgroundColor: '#ffffff', padding: '16px 20px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.775rem', fontWeight: 600, color: '#64748b' }}>Items Sold / Reused</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981', marginTop: 2 }}>
            {(currentUser.soldItems || []).length} items
          </div>
          <div style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 3 }}>
            Campus exchanges
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 10, overflowX: 'auto' }}>
        <button
          className={`filter-chip ${profileTab === 'active_listings' ? 'active' : ''}`}
          onClick={() => setProfileTab('active_listings')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <ShoppingBag size={16} />
          <span>My Active Listings ({totalItemsListed})</span>
        </button>

        <button
          className={`filter-chip ${profileTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setProfileTab('wishlist')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <Heart size={16} />
          <span>My Saved Wishlist ({wishlistedItems.length})</span>
        </button>

        <button
          className={`filter-chip ${profileTab === 'reported_items' ? 'active' : ''}`}
          onClick={() => setProfileTab('reported_items')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <Search size={16} />
          <span>My Reported Items ({myReportedItems.length})</span>
        </button>

        <button
          className={`filter-chip ${profileTab === 'inquiries' ? 'active' : ''}`}
          onClick={() => setProfileTab('inquiries')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <MessageSquare size={16} />
          <span>Campus Inquiries ({inquiries.length})</span>
        </button>

        <button
          className={`filter-chip ${profileTab === 'sold' ? 'active' : ''}`}
          onClick={() => setProfileTab('sold')}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 18px', fontSize: '0.85rem' }}
        >
          <DollarSign size={16} />
          <span>Sold &amp; Reused Items ({(currentUser.soldItems || []).length})</span>
        </button>
      </div>

      {/* Tab 1: Active Listings (Found + Lost + Marketplace) */}
      {profileTab === 'active_listings' && (
        <div>
          {totalItemsListed === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <ShoppingBag size={32} />
              </div>
              <h3 className="empty-state-title">You don't have any active listings</h3>
              <p className="empty-state-desc">
                Post marketplace items or report lost and found notices to see your listings here.
              </p>
            </div>
          ) : (
            <div>
              {/* Filter pills inside Active Listings */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setActiveListingFilter('all')}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 20,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: '1px solid',
                    backgroundColor: activeListingFilter === 'all' ? '#1e293b' : '#ffffff',
                    color: activeListingFilter === 'all' ? '#ffffff' : '#64748b',
                    borderColor: activeListingFilter === 'all' ? '#1e293b' : '#e2e8f0'
                  }}
                >
                  All Listed ({totalItemsListed})
                </button>
                {myLostItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveListingFilter('lost')}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 20,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: '1px solid',
                      backgroundColor: activeListingFilter === 'lost' ? '#ef4444' : '#ffffff',
                      color: activeListingFilter === 'lost' ? '#ffffff' : '#ef4444',
                      borderColor: activeListingFilter === 'lost' ? '#ef4444' : '#fecaca'
                    }}
                  >
                    Lost Items ({myLostItems.length})
                  </button>
                )}
                {myFoundReportedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveListingFilter('found')}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 20,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: '1px solid',
                      backgroundColor: activeListingFilter === 'found' ? '#10b981' : '#ffffff',
                      color: activeListingFilter === 'found' ? '#ffffff' : '#059669',
                      borderColor: activeListingFilter === 'found' ? '#10b981' : '#a7f3d0'
                    }}
                  >
                    Found Items ({myFoundReportedItems.length})
                  </button>
                )}
                {myMarketplaceListings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveListingFilter('marketplace')}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 20,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: '1px solid',
                      backgroundColor: activeListingFilter === 'marketplace' ? '#1a68ff' : '#ffffff',
                      color: activeListingFilter === 'marketplace' ? '#ffffff' : '#1a68ff',
                      borderColor: activeListingFilter === 'marketplace' ? '#1a68ff' : '#bfdbfe'
                    }}
                  >
                    Marketplace ({myMarketplaceListings.length})
                  </button>
                )}
              </div>

              {/* Grid of items */}
              <div className="profile-cards-grid">
                {/* Marketplace Items */}
                {(activeListingFilter === 'all' || activeListingFilter === 'marketplace') && myMarketplaceListings.map(item => (
                  <div key={`mkt-${item.id}`} style={{ position: 'relative' }}>
                    <ProductCard
                      item={item}
                      onWishlistToggle={onWishlistToggle}
                      onClickItem={onClickItem}
                    />
                    <div style={{
                      marginTop: 6,
                      padding: '8px 12px',
                      backgroundColor: '#ffffff',
                      borderRadius: 8,
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={13} /> Active Marketplace
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Delete listing "${item.title}"?`)) {
                            onDeleteListing(item.id);
                          }
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ef4444',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                ))}

                {/* Lost and Found items */}
                {myReportedItems
                  .filter(item => {
                    if (activeListingFilter === 'lost') return item.type === 'Lost';
                    if (activeListingFilter === 'found') return item.type === 'Found';
                    if (activeListingFilter === 'marketplace') return false;
                    return true;
                  })
                  .map(item => (
                    <div
                      key={`laf-listed-${item.id}`}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 12,
                        border: '1px solid #e2e8f0',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                      }}
                    >
                      <div style={{ position: 'relative', height: 140, backgroundColor: '#0f172a' }}>
                        <img
                          src={item.image_url || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80'}
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <span style={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          padding: '4px 8px',
                          borderRadius: 6,
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          backgroundColor: item.type === 'Found' ? '#10b981' : '#ef4444',
                          color: '#ffffff'
                        }}>
                          {item.type.toUpperCase()}
                        </span>
                        <span style={{
                          position: 'absolute',
                          top: 10,
                          right: 10,
                          padding: '4px 8px',
                          borderRadius: 6,
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          backgroundColor: item.status === 'Found' ? '#10b981' : '#fef3c7',
                          color: item.status === 'Found' ? '#ffffff' : '#b45309'
                        }}>
                          {item.status === 'Found'
                            ? (item.type === 'Found' ? 'RECEIVED BY OWNER' : 'RECEIVED')
                            : item.status || 'Active'}
                        </span>
                      </div>
                      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                          {item.title}
                        </h4>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, lineHeight: 1.4 }}>
                          {item.description}
                        </p>
                        <div style={{ marginTop: 'auto', paddingTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.725rem', color: '#94a3b8' }}>
                          <span>📍 {item.location}</span>
                          <span>{item.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Saved Wishlist */}
      {profileTab === 'wishlist' && (
        <div>
          {wishlistedItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Heart size={32} />
              </div>
              <h3 className="empty-state-title">Your wishlist is empty</h3>
              <p className="empty-state-desc">
                Click the heart icon on any campus listing to bookmark items here for easy tracking.
              </p>
            </div>
          ) : (
            <div className="listings-grid">
              {wishlistedItems.map(item => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onWishlistToggle={onWishlistToggle}
                  onClickItem={onClickItem}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Reported Items (Lost & Found) */}
      {profileTab === 'reported_items' && (
        <div>
          {myReportedItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={32} />
              </div>
              <h3 className="empty-state-title">No Lost &amp; Found items reported</h3>
              <p className="empty-state-desc">
                When you report a lost item or report finding someone's item, it will show up here with live status updates.
              </p>
            </div>
          ) : (
            <div className="profile-cards-grid">
              {myReportedItems.map(item => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ position: 'relative', height: 140, backgroundColor: '#0f172a' }}>
                    <img
                      src={item.image_url || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80'}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      padding: '4px 8px',
                      borderRadius: 6,
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      backgroundColor: item.type === 'Found' ? '#10b981' : '#ef4444',
                      color: '#ffffff'
                    }}>
                      {item.type.toUpperCase()}
                    </span>
                    <span style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      padding: '4px 8px',
                      borderRadius: 6,
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backgroundColor: item.status === 'Found' ? '#10b981' : '#fef3c7',
                      color: item.status === 'Found' ? '#ffffff' : '#b45309'
                    }}>
                      {item.status === 'Found'
                        ? (item.type === 'Found' ? 'RECEIVED BY OWNER' : 'RECEIVED')
                        : item.status || 'Active'}
                    </span>
                  </div>
                  <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, lineHeight: 1.4 }}>
                      {item.description}
                    </p>
                    <div style={{ marginTop: 'auto', paddingTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.725rem', color: '#94a3b8' }}>
                      <span>📍 {item.location}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Campus Inquiries / Messages */}
      {profileTab === 'inquiries' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {inquiries.map(inq => (
            <div
              key={inq.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 12,
                border: '1px solid #e2e8f0',
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <img
                    src={inq.senderAvatar}
                    alt={inq.senderName}
                    style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>{inq.senderName}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>• {inq.senderRole}</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#1a68ff', fontWeight: 600 }}>
                      Item: "{inq.listingTitle}"
                    </div>
                  </div>
                </div>

                <span style={{ fontSize: '0.725rem', color: '#94a3b8' }}>{inq.time}</span>
              </div>

              <div style={{
                backgroundColor: '#f8fafc',
                padding: '12px 14px',
                borderRadius: 8,
                fontSize: '0.85rem',
                color: '#334155',
                border: '1px solid #f1f5f9'
              }}>
                "{inq.lastMessage}"
              </div>

              {replySent[inq.id] ? (
                <div style={{ padding: 10, backgroundColor: '#ecfdf5', color: '#059669', borderRadius: 6, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={15} /> Reply sent to {inq.senderName} via Campus Messenger!
                </div>
              ) : (
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={`Reply to ${inq.senderName} (e.g. Sure, meet at Hostel C entrance at 6 PM)...`}
                    value={replyText[inq.id] || ''}
                    onChange={e => setReplyText(prev => ({ ...prev, [inq.id]: e.target.value }))}
                    style={{ fontSize: '0.85rem' }}
                  />
                  <button
                    className="btn-primary"
                    onClick={() => handleSendReply(inq.id)}
                    style={{ width: 'auto', padding: '0 16px' }}
                  >
                    <Send size={15} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Sold Items History */}
      {profileTab === 'sold' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(currentUser.soldItems || []).map(sold => (
            <div
              key={sold.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 12,
                border: '1px solid #e2e8f0',
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>{sold.title}</h4>
                <div style={{ fontSize: '0.775rem', color: '#64748b', marginTop: 2 }}>
                  Exchanged with <strong style={{ color: '#334155' }}>{sold.buyer}</strong> • {sold.date}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10b981' }}>
                  ₹{sold.price.toLocaleString('en-IN')}
                </span>
                <div style={{ fontSize: '0.725rem', color: '#059669', fontWeight: 600 }}>
                  Successfully Handed Over
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        currentUser={currentUser}
        onSave={handleSaveProfile}
      />

      <StudentIdCardModal
        isOpen={isIdModalOpen}
        onClose={() => setIsIdModalOpen(false)}
        currentUser={currentUser}
      />
    </div>
  );
}
