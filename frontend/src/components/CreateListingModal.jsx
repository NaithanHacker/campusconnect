import React, { useState, useRef } from 'react';
import { X, Sparkles, UploadCloud, Camera, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CAMPUS_LOCATIONS, CONDITIONS } from '../data/mockData';

const DEFAULT_LISTING_IMAGE = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80';

export default function CreateListingModal({ isOpen, onClose, onSubmit, defaultType = 'For Sale', currentUser }) {
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(defaultType === 'Free' ? 0 : '');
  const [category, setCategory] = useState('Electronics');
  const [condition, setCondition] = useState('Used - Good');
  const [location, setLocation] = useState('Hostel Block C');
  const [description, setDescription] = useState('');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');
  const [listingType, setListingType] = useState(defaultType);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleFileSelect = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      alert('Image size must be under 8MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result);
      setUploadedFileName(file.name);
      setUploadedFileSize((file.size / 1024).toFixed(0) + ' KB');
    };
    reader.readAsDataURL(file);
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
    if (!title.trim()) return alert('Please enter an item title');

    setLoading(true);
    const newListing = {
      title: title.trim(),
      price: listingType === 'Free' ? 0 : (Number(price) || 0),
      category,
      condition,
      location,
      description: description.trim(),
      image_url: uploadedImage || DEFAULT_LISTING_IMAGE,
      listing_type: listingType,
      seller_name: currentUser.name,
      seller_role: currentUser.department,
      seller_avatar: currentUser.avatar
    };

    await onSubmit(newListing);
    setLoading(false);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (_) {}

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={20} color="#1a68ff" />
            <h2 className="modal-title">
              {listingType === 'Wanted' ? 'Post a Wanted Item' : 'List an Item for Sale'}
            </h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Listing Type Selector */}
            <div className="form-group">
              <label className="form-label">Type</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {['For Sale', 'Free', 'Wanted'].map(t => (
                  <button
                    type="button"
                    key={t}
                    className={`filter-chip ${listingType === t ? 'active' : ''}`}
                    onClick={() => {
                      setListingType(t);
                      if (t === 'Free') setPrice(0);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="form-label">Item Title *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. MacBook Air M1, B.S. Grewal Math Book, Hero Cycle"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Price & Category */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Price (₹) {listingType === 'Free' ? '(Free)' : '*'}</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="₹"
                  value={listingType === 'Free' ? 0 : price}
                  onChange={e => setPrice(e.target.value)}
                  disabled={listingType === 'Free'}
                  required={listingType !== 'Free'}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  {['Books', 'Electronics', 'Furniture', 'Clothing', 'Stationery', 'Sports', 'Bicycles', 'Others'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Condition & Location */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Condition</label>
                <select
                  className="form-select"
                  value={condition}
                  onChange={e => setCondition(e.target.value)}
                >
                  {CONDITIONS.map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Campus Location</label>
                <select
                  className="form-select"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                >
                  {CAMPUS_LOCATIONS.filter(l => l !== 'All Campus Locations').map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Upload Photo from Computer */}
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>Item Photo *</span>
                <span style={{ fontSize: '0.725rem', color: '#64748b', fontWeight: 'normal' }}>
                  Upload from your computer
                </span>
              </label>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files && e.target.files[0];
                  handleFileSelect(file);
                }}
              />

              {uploadedImage ? (
                <div style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: 12,
                  overflow: 'hidden',
                  backgroundColor: '#ffffff'
                }}>
                  <div style={{ position: 'relative', height: 180, backgroundColor: '#0f172a' }}>
                    <img
                      src={uploadedImage}
                      alt="Listing Preview"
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
                        width: 30,
                        height: 30,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      title="Remove photo"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div style={{
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    backgroundColor: '#f8fafc',
                    borderTop: '1px solid #f1f5f9'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden' }}>
                      <CheckCircle2 size={16} color="#10b981" flexShrink={0} />
                      <span style={{ fontWeight: 600, color: '#0f172a', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {uploadedFileName || 'Photo selected'}
                      </span>
                      {uploadedFileSize && <span style={{ color: '#64748b' }}>({uploadedFileSize})</span>}
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      className="btn-secondary"
                      style={{ padding: '5px 12px', fontSize: '0.75rem', flexShrink: 0 }}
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
                    padding: '24px 20px',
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
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: '#e0f2fe',
                    color: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px'
                  }}>
                    <UploadCloud size={22} />
                  </div>

                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                    Choose photo from computer
                  </div>

                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 3 }}>
                    PNG, JPG, WEBP (Max 8MB)
                  </div>

                  <button
                    type="button"
                    className="btn-primary"
                    style={{
                      marginTop: 12,
                      display: 'inline-flex',
                      width: 'auto',
                      padding: '7px 16px',
                      fontSize: '0.8rem',
                      gap: 6
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (fileInputRef.current) fileInputRef.current.click();
                    }}
                  >
                    <Camera size={15} />
                    <span>Upload from Computer</span>
                  </button>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description & In-Campus Pickup Details</label>
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Describe condition, reason for selling, hostel block pickup timing, included accessories..."
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading} style={{ width: 'auto' }}>
              {loading ? 'Publishing...' : 'Publish to Campus Connect'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
