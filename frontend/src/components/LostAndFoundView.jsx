import React, { useState, useEffect, useRef } from 'react';
import {
  SearchCheck,
  Plus,
  MapPin,
  Calendar,
  CheckCircle2,
  X,
  Sparkles,
  PhoneCall,
  ShieldCheck,
  Search,
  Tag,
  Gift,
  MessageCircle,
  Share2,
  Clock,
  Eye,
  Check,
  AlertCircle,
  ArrowRight,
  Info,
  UploadCloud,
  Camera,
  Trash2
} from 'lucide-react';
import { getLostAndFound, addLostAndFound, updateLostAndFoundStatus } from '../lib/api';
import { sendFoundReportChatMessage, confirmItemFoundInChat } from '../data/chatService';
import { findStudentByNameOrRole } from '../data/studentAuthService';
import confetti from 'canvas-confetti';

const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80';


export default function LostAndFoundView({
  onShowToast,
  initialSelectedItem,
  onClearInitialItem,
  onOpenChat,
  currentUser
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modals
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedDetailItem, setSelectedDetailItem] = useState(null);
  const [claimItem, setClaimItem] = useState(null);
  const [claimProof, setClaimProof] = useState('');
  const [claimName, setClaimName] = useState(currentUser ? `${currentUser.name} (${currentUser.studentId || 'Student'})` : '');
  const [claimContact, setClaimContact] = useState(currentUser?.phone || '');
  const [claimSubmitted, setClaimSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Report Form state & Computer File Upload
  const fileInputRef = useRef(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');

  const [title, setTitle] = useState('');
  const [type, setType] = useState('Lost');
  const [category, setCategory] = useState('Bottles & Flasks');
  const [location, setLocation] = useState('Academic Block Lawn');
  const [contact, setContact] = useState('Harshit (Room 304, Hostel C - Ph: +91 98765 43210)');
  const [dateStr, setDateStr] = useState('Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  // Handle item passed from Dashboard
  useEffect(() => {
    if (initialSelectedItem) {
      setSelectedDetailItem(initialSelectedItem);
      if (onClearInitialItem) onClearInitialItem();
    }
  }, [initialSelectedItem]);

  const loadItems = async () => {
    setLoading(true);
    const res = await getLostAndFound();
    setItems(res.data || []);
    setLoading(false);
  };

  // Real-time synchronization for status updates
  useEffect(() => {
    const handleSync = () => {
      loadItems();
    };
    window.addEventListener('campus_laf_updated', handleSync);
    window.addEventListener('campus_chat_updated', handleSync);
    return () => {
      window.removeEventListener('campus_laf_updated', handleSync);
      window.removeEventListener('campus_chat_updated', handleSync);
    };
  }, []);

  const handleOpenClaimModal = (item) => {
    setClaimItem(item);
    if (currentUser) {
      setClaimName(`${currentUser.name} (${currentUser.studentId || 'Student'})`);
      setClaimContact(currentUser.phone || '');
    }
  };

  const checkIsOwner = (item) => {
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

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      if (onShowToast) onShowToast('Please select a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      if (onShowToast) onShowToast('File size must be under 8MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result);
      setUploadedFileName(file.name);
      setUploadedFileSize((file.size / 1024).toFixed(0) + ' KB');
      if (onShowToast) onShowToast(`📷 Selected: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files && e.target.files[0];
    handleFileSelect(file);
  };

  const handleRemovePhoto = () => {
    setUploadedImage(null);
    setUploadedFileName('');
    setUploadedFileSize('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      if (onShowToast) onShowToast('Please provide a title and detailed description.');
      return;
    }

    const fallbackImage = type === 'Lost'
      ? 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80'
      : DEFAULT_FALLBACK_IMAGE;

    const newItem = {
      title: title.trim(),
      type,
      category,
      location: location.trim(),
      contact: contact.trim(),
      creator_id: currentUser?.id,
      creator_name: currentUser?.name,
      creator_avatar: currentUser?.avatar,
      creator_email: currentUser?.email,
      creator_studentId: currentUser?.studentId,
      date: dateStr.trim() || 'Just now',
      description: description.trim(),
      image_url: uploadedImage || fallbackImage,
      reward: reward.trim() || null,
      status: 'Active'
    };

    await addLostAndFound(newItem);
    window.dispatchEvent(new CustomEvent('campus_laf_updated'));

    setIsReportModalOpen(false);
    setTitle('');
    setDescription('');
    setReward('');
    handleRemovePhoto();
    await loadItems();

    try {
      confetti({ particleCount: 60, spread: 70 });
    } catch (_) { }

    if (onShowToast) {
      onShowToast(`📢 ${type} notice posted successfully to Campus Lost & Found!`);
    }
  };

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    if (!claimProof.trim()) return;

    setClaimSubmitted(true);
    const updatedStatus = 'Found Reported - Handover Pending';

    // 1. Update status in Lost & Found database/store
    await updateLostAndFoundStatus(claimItem.id, updatedStatus);
    window.dispatchEvent(new CustomEvent('campus_laf_updated'));

    // 2. Resolve owner who posted the missing item
    const owner = findStudentByNameOrRole(claimItem.creator_name || claimItem.contact) || {
      id: claimItem.creator_id || 'stu-harshit',
      name: claimItem.contact ? claimItem.contact.split('(')[0].trim() : 'Item Owner',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      department: 'Campus Student',
      phone: claimItem.contact ? (claimItem.contact.match(/Ph:\s*([^\)]+)/)?.[1] || '') : ''
    };

    // 3. Send message directly to the owner in Campus Chat Messenger!
    const chatRes = sendFoundReportChatMessage({
      fromStudent: currentUser || {
        id: 'finder-' + Date.now(),
        name: claimName || 'Campus Student',
        department: 'Campus Student',
        phone: claimContact
      },
      toStudent: owner,
      item: claimItem,
      meetingProof: claimProof,
      contactInfo: claimContact
    });

    setItems(prev => prev.map(it => {
      if (it.id === claimItem.id) {
        return { ...it, status: updatedStatus };
      }
      return it;
    }));

    if (selectedDetailItem && selectedDetailItem.id === claimItem.id) {
      setSelectedDetailItem(prev => ({ ...prev, status: updatedStatus }));
    }

    try {
      confetti({ particleCount: 75, spread: 80 });
    } catch (_) { }

    if (onShowToast) {
      onShowToast(`📩 Message sent to ${owner.name} in Campus Chat! Handover details shared.`);
    }

    setTimeout(() => {
      setClaimSubmitted(false);
      setClaimProof('');
      setClaimItem(null);
      if (onOpenChat && chatRes?.activeThreadId) {
        onOpenChat({
          id: claimItem.id,
          title: claimItem.title,
          activeThreadId: chatRes.activeThreadId,
          seller_name: owner.name,
          seller_avatar: claimItem.image_url,
          price: claimItem.reward || 'Lost & Found Notice'
        });
      }
    }, 2000);
  };

  const handleConfirmItemFound = async (item) => {
    const updatedStatus = 'Found';

    // 1. Update Lost & Found store
    await updateLostAndFoundStatus(item.id, updatedStatus);
    window.dispatchEvent(new CustomEvent('campus_laf_updated'));

    // 2. Update Chat threads & send official confirmation
    confirmItemFoundInChat(item.id, currentUser);

    setItems(prev => prev.map(it => it.id === item.id ? { ...it, status: updatedStatus } : it));
    if (selectedDetailItem && selectedDetailItem.id === item.id) {
      setSelectedDetailItem(prev => ({ ...prev, status: updatedStatus }));
    }

    try {
      confetti({ particleCount: 85, spread: 90 });
    } catch (_) { }

    if (onShowToast) {
      onShowToast(`🎉 Awesome! "${item.title}" confirmed as Found in both Lost & Found and Chat!`);
    }
  };

  const handleShareNotice = (item) => {
    const text = `Campus Lost & Found Notice: [${item.type.toUpperCase()}] ${item.title} at ${item.location}. Contact: ${item.contact}`;
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    if (onShowToast) onShowToast('Notice details copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleChatWithReporter = (item) => {
    if (onOpenChat) {
      onOpenChat({
        id: item.id,
        title: item.title,
        seller_name: item.contact.split('(')[0].trim() || 'Campus Student',
        seller_avatar: item.image_url,
        price: item.type === 'Lost' ? 'Lost Item' : 'Found Item'
      });
    } else if (onShowToast) {
      onShowToast(`Connecting to ${item.contact}...`);
    }
  };

  // Filter items
  const categoriesList = ['All', 'Bottles & Flasks', 'Wallets & Cards', 'College IDs & Cards', 'Electronics & Gadgets', 'Keys & Access', 'Accessories & Watches', 'Books & Notes', 'Others'];

  const filtered = items.filter(it => {
    if (filterType !== 'All' && it.type !== filterType) return false;
    if (selectedCategory !== 'All' && it.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const titleMatch = (it.title || '').toLowerCase().includes(q);
      const descMatch = (it.description || '').toLowerCase().includes(q);
      const locMatch = (it.location || '').toLowerCase().includes(q);
      const catMatch = (it.category || '').toLowerCase().includes(q);
      const contactMatch = (it.contact || '').toLowerCase().includes(q);
      return titleMatch || descMatch || locMatch || catMatch || contactMatch;
    }
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Hero Banner - matching Marketplace Attachment Theme */}
      <div className="hero-banner" style={{ justifyContent: 'space-between', paddingRight: 32, marginBottom: 0, border: '1px solid #e2e8f0', flexWrap: 'wrap', gap: 16 }}>
        <img
          src="/campus-banner.jpg"
          alt="Campus grounds"
          className="hero-banner-bg"
        />
        <div className="hero-banner-gradient" />

        <div className="hero-banner-content" style={{ maxWidth: 620 }}>
          <span className="hero-tag">CAMPUS LOST &amp; FOUND PORTAL</span>
          <h1 className="hero-title">Lost Something? Found an Item?</h1>
          <p className="hero-desc">
            Lost your bottle, keys, student ID, or calculator? Check active campus reports or submit a found item to reconnect belongings with their owners.
          </p>
        </div>

        {/* Action Button & Stats Right */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 8
        }}>
          <button
            className="btn-primary"
            style={{ width: 'auto', padding: '11px 22px', fontSize: '0.9rem', gap: 8 }}
            onClick={() => setIsReportModalOpen(true)}
          >
            <Plus size={18} />
            <span>Report Lost / Found Item</span>
          </button>

          <span style={{
            fontSize: '0.75rem',
            color: '#64748b',
            fontWeight: 600
          }}>
            • {items.length} active campus notices
          </span>
        </div>
      </div>

      {/* Controls Strip: Tabs & Search */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
        backgroundColor: '#ffffff',
        padding: '14px 18px',
        borderRadius: 12,
        border: '1px solid #e2e8f0'
      }}>
        {/* Left: Type pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'All', label: 'All Notices', count: items.length },
            { id: 'Lost', label: 'Lost Items', count: items.filter(i => i.type === 'Lost').length },
            { id: 'Found', label: 'Found Items', count: items.filter(i => i.type === 'Found').length }
          ].map(t => (
            <button
              key={t.id}
              className={`filter-chip ${filterType === t.id ? 'active' : ''}`}
              onClick={() => setFilterType(t.id)}
              style={{ padding: '7px 16px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <span>{t.label}</span>
              <span style={{
                fontSize: '0.7rem',
                padding: '1px 6px',
                borderRadius: 10,
                backgroundColor: filterType === t.id ? 'rgba(255,255,255,0.25)' : '#e2e8f0',
                color: filterType === t.id ? '#ffffff' : '#475569',
                fontWeight: 700
              }}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Right: Search & Category dropdown */}
        <div className="laf-search-row" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <select
            className="form-select laf-category-select"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            style={{ width: 170, fontSize: '0.825rem', height: 38 }}
          >
            {categoriesList.map(c => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
            ))}
          </select>

          <div className="laf-search-input-wrap" style={{ position: 'relative', width: 260 }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: '#94a3b8' }} />
            <input
              type="text"
              className="form-input"
              placeholder="Search by name, marks, location..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ paddingLeft: 32, fontSize: '0.825rem', height: 38 }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Items */}
      {loading ? (
        <div style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>
          Loading campus notices...
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <SearchCheck size={36} />
          </div>
          <h3 className="empty-state-title">No notices found</h3>
          <p className="empty-state-desc">
            No matching items found for your search criteria. You can clear filters or post a new notice!
          </p>
          <button
            className="btn-secondary"
            style={{ marginTop: 12 }}
            onClick={() => { setFilterType('All'); setSelectedCategory('All'); setSearchQuery(''); }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="laf-cards-grid">
          {filtered.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedDetailItem(item)}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 12,
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = '#cbd5e1';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.03)';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              {/* Photo Area */}
              <div style={{ position: 'relative', height: 180, backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
                <img
                  src={item.image_url || item.image || DEFAULT_FALLBACK_IMAGE}
                  alt={item.title}
                  onError={(e) => { e.currentTarget.src = DEFAULT_FALLBACK_IMAGE; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                {/* Type Badge: LOST (red) or FOUND (emerald) */}
                <div style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.5px',
                  backgroundColor: item.type === 'Found' ? '#10b981' : '#ef4444',
                  color: '#ffffff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff' }}></span>
                  <span>{item.type.toUpperCase()}</span>
                </div>

                {/* Status or Reward Badge */}
                {item.status === 'Found' ? (
                  <span style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    backgroundColor: '#10b981',
                    color: '#ffffff',
                    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}>
                    <CheckCircle2 size={12} />
                    <span>{item.type === 'Found' ? 'RECEIVED BY OWNER' : 'RECEIVED'}</span>
                  </span>
                ) : item.status && item.status !== 'Active' ? (
                  <span style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    backgroundColor: '#fef3c7',
                    color: '#b45309',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                  }}>
                    {item.status}
                  </span>
                ) : item.reward ? (
                  <span style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    backgroundColor: '#fffbeb',
                    color: '#b45309',
                    border: '1px solid #fde68a',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
                  }}>
                    🎁 Reward
                  </span>
                ) : null}

                {/* Category Pill Over Image */}
                <span style={{
                  position: 'absolute',
                  bottom: 8,
                  left: 10,
                  padding: '3px 8px',
                  borderRadius: 4,
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  backgroundColor: 'rgba(15, 23, 42, 0.75)',
                  color: '#ffffff',
                  backdropFilter: 'blur(4px)'
                }}>
                  {item.category || 'General'}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '16px 16px 14px', display: 'flex', flexDirection: 'column', flex: 1, gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
                    {item.title}
                  </h3>
                </div>

                {/* Detailed Description Preview */}
                <p style={{
                  fontSize: '0.8rem',
                  color: '#64748b',
                  lineHeight: 1.45,
                  margin: 0,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {item.description || 'No additional description provided.'}
                </p>

                {/* Location & Date */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  fontSize: '0.75rem',
                  color: '#475569',
                  marginTop: 'auto',
                  paddingTop: 10,
                  borderTop: '1px solid #f1f5f9'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <MapPin size={13} color="#1a68ff" flexShrink={0} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.location}</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Calendar size={13} color="#64748b" flexShrink={0} />
                    <span>{item.date || 'Recently'}</span>
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <PhoneCall size={13} color="#10b981" flexShrink={0} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.contact}</span>
                  </span>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
                  <button
                    className="btn-secondary-outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDetailItem(item);
                    }}
                    style={{ padding: '7px 8px', fontSize: '0.775rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                  >
                    <Eye size={13} />
                    <span>View Details</span>
                  </button>

                  {item.status === 'Found' ? (
                    <div style={{
                      padding: '7px 6px',
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      backgroundColor: '#ecfdf5',
                      color: '#059669',
                      border: '1px solid #a7f3d0',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4
                    }}>
                      <CheckCircle2 size={13} />
                      <span>{item.type === 'Found' ? 'Received by Owner' : 'Received'}</span>
                    </div>
                  ) : (item.status === 'Found Reported - Handover Pending' || item.status === 'Claim Verification Pending') && checkIsOwner(item) ? (
                    <button
                      className="btn-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleConfirmItemFound(item);
                      }}
                      style={{
                        padding: '7px 6px',
                        fontSize: '0.725rem',
                        backgroundColor: '#10b981',
                        borderColor: '#10b981',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                        fontWeight: 700
                      }}
                      title="Click to confirm you received your item back"
                    >
                      <CheckCircle2 size={13} />
                      <span>Confirm Found</span>
                    </button>
                  ) : (
                    <button
                      className="btn-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenClaimModal(item);
                      }}
                      style={{
                        padding: '7px 8px',
                        fontSize: '0.775rem',
                        backgroundColor: item.type === 'Found' ? '#10b981' : '#1a68ff',
                        borderColor: item.type === 'Found' ? '#10b981' : '#1a68ff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4
                      }}
                    >
                      <span>{item.type === 'Found' ? '🙋 Claim Item' : '🤝 Found This'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. FULL ITEM DETAIL MODAL */}
      {/* ======================================================== */}
      {selectedDetailItem && (
        <div className="modal-overlay" onClick={() => setSelectedDetailItem(null)}>
          <div
            className="modal-card"
            style={{ maxWidth: 620, maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  backgroundColor: selectedDetailItem.type === 'Found' ? '#10b981' : '#ef4444',
                  color: '#ffffff'
                }}>
                  {selectedDetailItem.type.toUpperCase()} NOTICE
                </span>
                {selectedDetailItem.status && selectedDetailItem.status !== 'Active' && (
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: '0.725rem',
                    fontWeight: 700,
                    backgroundColor: selectedDetailItem.status === 'Found' ? '#10b981' : '#fef3c7',
                    color: selectedDetailItem.status === 'Found' ? '#ffffff' : '#b45309'
                  }}>
                    {selectedDetailItem.status === 'Found'
                      ? (selectedDetailItem.type === 'Found' ? 'RECEIVED BY OWNER' : 'RECEIVED')
                      : selectedDetailItem.status}
                  </span>
                )}
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedDetailItem(null)}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* High-res Image Preview */}
              <div style={{
                position: 'relative',
                height: 240,
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: '#0f172a'
              }}>
                <img
                  src={selectedDetailItem.image_url || selectedDetailItem.image || DEFAULT_FALLBACK_IMAGE}
                  alt={selectedDetailItem.title}
                  onError={(e) => { e.currentTarget.src = DEFAULT_FALLBACK_IMAGE; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  color: '#ffffff',
                  backdropFilter: 'blur(4px)'
                }}>
                  Category: {selectedDetailItem.category || 'General'}
                </span>
              </div>

              {/* Title & Timing */}
              <div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
                  {selectedDetailItem.title}
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8, fontSize: '0.8rem', color: '#64748b' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={14} /> Reported: {selectedDetailItem.date || 'Recently'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#1a68ff', fontWeight: 600 }}>
                    <MapPin size={14} /> {selectedDetailItem.location}
                  </span>
                </div>
              </div>

              {/* Detailed Description Box */}
              <div style={{
                backgroundColor: '#f8fafc',
                padding: '16px 18px',
                borderRadius: 10,
                border: '1px solid #e2e8f0'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: '#0f172a', fontWeight: 700, fontSize: '0.875rem' }}>
                  <Info size={16} color="#1a68ff" />
                  <span>Item Description &amp; Distinguishing Marks</span>
                </div>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#334155',
                  lineHeight: 1.6,
                  margin: 0,
                  whiteSpace: 'pre-wrap'
                }}>
                  {selectedDetailItem.description || 'No detailed description provided.'}
                </p>
              </div>

              {/* Optional Reward Alert */}
              {selectedDetailItem.reward && (
                <div style={{
                  backgroundColor: '#fffbeb',
                  border: '1px solid #fde68a',
                  padding: '12px 16px',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: '#92400e',
                  fontSize: '0.85rem'
                }}>
                  <Gift size={18} color="#b45309" />
                  <div>
                    <strong>Reward Offered: </strong> {selectedDetailItem.reward}
                  </div>
                </div>
              )}

              {/* Contact & Handover Point */}
              <div style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: 10,
                padding: '14px 16px'
              }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginBottom: 4 }}>
                  {selectedDetailItem.type === 'Found' ? 'Finder / Handover Desk' : 'Owner / Student Contact'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
                  <div style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    backgroundColor: '#ecfdf5',
                    color: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <PhoneCall size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#0f172a' }}>
                      {selectedDetailItem.contact}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      Location: {selectedDetailItem.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="modal-footer" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleShareNotice(selectedDetailItem)}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                {copiedLink ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
                <span>{copiedLink ? 'Copied' : 'Share Notice'}</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleChatWithReporter(selectedDetailItem)}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <MessageCircle size={16} color="#1a68ff" />
                <span>Message Reporter</span>
              </button>

              {selectedDetailItem.status === 'Found' ? (
                <div style={{
                  backgroundColor: '#ecfdf5',
                  color: '#059669',
                  border: '1px solid #a7f3d0',
                  padding: '8px 16px',
                  borderRadius: 8,
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}>
                  <CheckCircle2 size={16} />
                  <span>
                    {selectedDetailItem.type === 'Found'
                      ? 'Item Received by Owner & Handed Over'
                      : 'Item Received by Owner (Recovered)'}
                  </span>
                </div>
              ) : (selectedDetailItem.status === 'Found Reported - Handover Pending' || selectedDetailItem.status === 'Claim Verification Pending') && checkIsOwner(selectedDetailItem) ? (
                <button
                  type="button"
                  className="btn-primary"
                  style={{
                    width: 'auto',
                    backgroundColor: '#10b981',
                    borderColor: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 700
                  }}
                  onClick={() => handleConfirmItemFound(selectedDetailItem)}
                >
                  <CheckCircle2 size={16} />
                  <span>Confirm Item Received (Mark as Found)</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  style={{
                    width: 'auto',
                    backgroundColor: selectedDetailItem.type === 'Found' ? '#10b981' : '#1a68ff',
                    borderColor: selectedDetailItem.type === 'Found' ? '#10b981' : '#1a68ff'
                  }}
                  onClick={() => {
                    handleOpenClaimModal(selectedDetailItem);
                  }}
                >
                  {selectedDetailItem.type === 'Found' ? '🙋 This is Mine (Claim Item)' : '🤝 I Have Found This Item'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. CLAIM VERIFICATION MODAL */}
      {/* ======================================================== */}
      {claimItem && (
        <div className="modal-overlay" onClick={() => setClaimItem(null)}>
          <div className="modal-card" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={20} color="#10b981" />
                <h3 className="modal-title" style={{ fontSize: '1.1rem', margin: 0 }}>
                  {claimItem.type === 'Found' ? 'Claim Your Belonging' : 'Report Item Recovery'}
                </h3>
              </div>
              <button className="modal-close-btn" onClick={() => setClaimItem(null)}>
                <X size={20} />
              </button>
            </div>

            {claimSubmitted ? (
              <div style={{ padding: '32px 20px', textAlign: 'center' }}>
                <CheckCircle2 size={50} color="#10b981" style={{ margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Verification Submitted!
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: 8, lineHeight: 1.5 }}>
                  Your claim proof has been recorded and transmitted to <strong>{claimItem.contact}</strong>. Please meet at the designated handover point with your student ID.
                </p>
              </div>
            ) : (
              <form onSubmit={handleClaimSubmit}>
                <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: 8, fontSize: '0.825rem', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: 700, color: '#0f172a' }}>Item: {claimItem.title}</div>
                    <div style={{ color: '#64748b', marginTop: 2 }}>Handover point: {claimItem.location}</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Name &amp; Student Roll Number *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={claimName}
                      onChange={e => setClaimName(e.target.value)}
                      placeholder="e.g. Harshit (2023CSE0442)"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Phone / Contact *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={claimContact}
                      onChange={e => setClaimContact(e.target.value)}
                      placeholder="e.g. +91 98765 43210 or Room 304 Hostel C"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      {claimItem.type === 'Found'
                        ? 'Verification Proof (Color, marks, stickers, password, exact contents) *'
                        : 'Where & when can the student meet you on campus to collect it? *'}
                    </label>
                    <textarea
                      className="form-textarea"
                      rows={4}
                      placeholder={claimItem.type === 'Found'
                        ? "e.g. It has a slight dent on the bottom rim and a blue sticker. Inside there is an SBI debit card ending in 412..."
                        : "e.g. I am at Computer Lab 3 until 5 PM today, or you can find me in Hostel C Room 304."}
                      value={claimProof}
                      onChange={e => setClaimProof(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => setClaimItem(null)}>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: 'auto',
                      backgroundColor: claimItem.type === 'Found' ? '#10b981' : '#1a68ff',
                      borderColor: claimItem.type === 'Found' ? '#10b981' : '#1a68ff'
                    }}
                  >
                    Submit Verification
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. REPORT A LOST OR FOUND ITEM MODAL */}
      {/* ======================================================== */}
      {isReportModalOpen && (
        <div className="modal-overlay" onClick={() => setIsReportModalOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: 640, maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <SearchCheck size={20} color="#1a68ff" />
                <h3 className="modal-title" style={{ fontSize: '1.15rem', margin: 0 }}>
                  Report Campus Lost or Found Item
                </h3>
              </div>
              <button className="modal-close-btn" onClick={() => setIsReportModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* 1. Report Type Switch */}
                <div className="form-group">
                  <label className="form-label">Notice Type *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <button
                      type="button"
                      className={`filter-chip ${type === 'Lost' ? 'active' : ''}`}
                      onClick={() => setType('Lost')}
                      style={{
                        padding: '10px 14px',
                        justifyContent: 'center',
                        backgroundColor: type === 'Lost' ? '#ef4444' : '#f8fafc',
                        color: type === 'Lost' ? '#ffffff' : '#475569',
                        borderColor: type === 'Lost' ? '#ef4444' : '#e2e8f0',
                        fontWeight: 700
                      }}
                    >
                      🔴 I Lost an Item (Kho Gaya)
                    </button>

                    <button
                      type="button"
                      className={`filter-chip ${type === 'Found' ? 'active' : ''}`}
                      onClick={() => setType('Found')}
                      style={{
                        padding: '10px 14px',
                        justifyContent: 'center',
                        backgroundColor: type === 'Found' ? '#10b981' : '#f8fafc',
                        color: type === 'Found' ? '#ffffff' : '#475569',
                        borderColor: type === 'Found' ? '#10b981' : '#e2e8f0',
                        fontWeight: 700
                      }}
                    >
                      🟢 I Found an Item (Mila Hai)
                    </button>
                  </div>
                </div>

                {/* 2. Title */}
                <div className="form-group">
                  <label className="form-label">Item Title &amp; Brand *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Blue Milton Insulated Bottle, Wildhorn Black Wallet, Casio FX-991EX"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                  />
                </div>

                {/* 3. Category & Location */}
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select
                      className="form-select"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                    >
                      {categoriesList.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Campus Location *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Academic Block Lawn (Bench 4), Central Library 2nd Fl"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* 4. Contact & Date */}
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Contact / Where to Claim *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Harshit (Room 304, Hostel C - Ph: 98765 43210)"
                      value={contact}
                      onChange={e => setContact(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Date &amp; Time *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Today, 11:30 AM or Aug 30, 4:30 PM"
                      value={dateStr}
                      onChange={e => setDateStr(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* 5. Detailed Description */}
                <div className="form-group">
                  <label className="form-label">Detailed Description &amp; Identifying Marks *</label>
                  <textarea
                    className="form-textarea"
                    rows={4}
                    placeholder="Provide specific details so the rightful owner can verify: color, model, scratches, stickers, logos, contents inside (cards, money, data)..."
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                  />
                </div>

                {/* 6. Optional Reward */}
                {type === 'Lost' && (
                  <div className="form-group">
                    <label className="form-label">Optional Finder Reward</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Free Canteen Coffee / ₹150 / Great Thanks"
                      value={reward}
                      onChange={e => setReward(e.target.value)}
                    />
                  </div>
                )}

                {/* 7. Upload Photo from Computer */}
                <div className="form-group">
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>Item Photo (From Your Computer)</span>
                    <span style={{ fontSize: '0.725rem', color: '#64748b', fontWeight: 'normal' }}>
                      PNG, JPG, WEBP (Max 8MB)
                    </span>
                  </label>

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileInputChange}
                  />

                  {uploadedImage ? (
                    <div style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: 12,
                      overflow: 'hidden',
                      backgroundColor: '#ffffff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                    }}>
                      <div style={{ position: 'relative', height: 210, backgroundColor: '#0f172a' }}>
                        <img
                          src={uploadedImage}
                          alt="Uploaded Preview"
                          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                        <button
                          type="button"
                          onClick={handleRemovePhoto}
                          style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            backgroundColor: 'rgba(239, 68, 68, 0.95)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '50%',
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                            transition: 'transform 0.15s ease'
                          }}
                          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                          title="Remove photo"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div style={{
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.825rem',
                        backgroundColor: '#f8fafc',
                        borderTop: '1px solid #f1f5f9'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden' }}>
                          <CheckCircle2 size={17} color="#10b981" flexShrink={0} />
                          <span style={{ fontWeight: 600, color: '#0f172a', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            {uploadedFileName || 'Photo selected from computer'}
                          </span>
                          {uploadedFileSize && <span style={{ color: '#64748b' }}>({uploadedFileSize})</span>}
                        </div>

                        <button
                          type="button"
                          onClick={() => fileInputRef.current && fileInputRef.current.click()}
                          className="btn-secondary"
                          style={{ padding: '6px 14px', fontSize: '0.775rem', flexShrink: 0 }}
                        >
                          Change Photo
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                      style={{
                        border: '2px dashed #cbd5e1',
                        borderRadius: 12,
                        padding: '30px 20px',
                        textAlign: 'center',
                        backgroundColor: '#f8fafc',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#1a68ff';
                        e.currentTarget.style.backgroundColor = '#eff6ff';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#cbd5e1';
                        e.currentTarget.style.backgroundColor = '#f8fafc';
                      }}
                    >
                      <div style={{
                        width: 50,
                        height: 50,
                        borderRadius: 12,
                        backgroundColor: '#e0f2fe',
                        color: '#0284c7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px'
                      }}>
                        <UploadCloud size={26} />
                      </div>

                      <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
                        Click to choose a photo from your computer
                      </div>

                      <div style={{ fontSize: '0.785rem', color: '#64748b', marginTop: 4 }}>
                        Supports JPG, PNG, WEBP, GIF (Max 8MB) • Drag &amp; drop anywhere in this box
                      </div>

                      <button
                        type="button"
                        className="btn-primary"
                        style={{
                          marginTop: 14,
                          display: 'inline-flex',
                          width: 'auto',
                          padding: '9px 20px',
                          fontSize: '0.85rem',
                          gap: 8,
                          borderRadius: 8
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (fileInputRef.current) fileInputRef.current.click();
                        }}
                      >
                        <Camera size={16} />
                        <span>Browse Computer Files</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsReportModalOpen(false)}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: 'auto',
                    backgroundColor: type === 'Found' ? '#10b981' : '#1a68ff',
                    borderColor: type === 'Found' ? '#10b981' : '#1a68ff'
                  }}
                >
                  Post Notice to Campus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
