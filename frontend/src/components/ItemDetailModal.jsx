import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Clock, 
  Heart, 
  Send, 
  ShieldCheck, 
  DollarSign, 
  Trash2, 
  CheckCircle2, 
  MessageSquare, 
  Share2, 
  Check, 
  AlertCircle 
} from 'lucide-react';

export default function ItemDetailModal({ 
  item, 
  isOpen, 
  onClose, 
  onWishlistToggle, 
  onDeleteListing,
  onOpenChat,
  onShowToast,
  currentUser 
}) {
  const [offerPrice, setOfferPrice] = useState('');
  const [offerSent, setOfferSent] = useState(false);
  const [isSold, setIsSold] = useState(item?.is_sold || false);

  if (!isOpen || !item) return null;

  const handleSendOffer = (e) => {
    e.preventDefault();
    if (!offerPrice) return;

    setOfferSent(true);
    if (onShowToast) {
      onShowToast(`💰 Offer of ₹${Number(offerPrice).toLocaleString('en-IN')} submitted to ${item.seller_name}!`);
    }

    setTimeout(() => {
      setOfferPrice('');
      setOfferSent(false);
    }, 3500);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.origin + '/?item=' + item.id);
    if (onShowToast) {
      onShowToast('🔗 Listing link copied to clipboard!');
    }
  };

  const formatPrice = (val) => {
    if (val === 0 || val === '0') return 'FREE';
    return `₹${Number(val).toLocaleString('en-IN')}`;
  };

  const isOwner = currentUser && (
    item.seller_name.toLowerCase().includes(currentUser.name.toLowerCase()) || 
    item.seller_name.includes('Harshit')
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 760 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className={`badge badge-${item.category}`}>{item.category}</span>
            <span className="badge badge-condition">{item.condition}</span>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{item.listing_type}</span>
            {isSold && (
              <span style={{ backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: 4 }}>
                SOLD OUT
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              onClick={handleShare}
              style={{
                background: 'none',
                border: '1px solid #e2e8f0',
                borderRadius: '50%',
                width: 32,
                height: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                cursor: 'pointer'
              }}
              title="Share listing"
            >
              <Share2 size={15} />
            </button>

            <button
              className={`wishlist-btn ${item.is_wishlisted ? 'active' : ''}`}
              style={{ position: 'static' }}
              onClick={() => onWishlistToggle(item.id)}
              title="Toggle Wishlist"
            >
              <Heart size={16} />
            </button>

            <button className="modal-close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="detail-modal-layout">
            {/* Left: Image & Safety */}
            <div>
              <div className="detail-img-container" style={{ position: 'relative' }}>
                <img src={item.image_url} alt={item.title} className="detail-img" />
                {isSold && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(15, 23, 42, 0.65)',
                    backdropFilter: 'blur(2px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em'
                  }}>
                    ITEM SOLD
                  </div>
                )}
              </div>

              {/* Campus Safety Card */}
              <div style={{ marginTop: 14, padding: 12, backgroundColor: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontWeight: 700, fontSize: '0.8rem', marginBottom: 4 }}>
                  <ShieldCheck size={16} />
                  <span>Campus Safety Verified Peer</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#166534', lineHeight: 1.4 }}>
                  Verified student seller. Meet at public campus points (Hostel common rooms, Canteen, or Library) for smooth in-person inspection.
                </p>
              </div>
            </div>

            {/* Right: Info & Actions */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="detail-price">{formatPrice(item.price)}</div>
              <h2 className="detail-title">{item.title}</h2>

              <div style={{ display: 'flex', gap: 14, fontSize: '0.8rem', color: '#64748b', marginBottom: 14 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <MapPin size={14} color="#1a68ff" /> {item.location}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={14} /> {item.time_posted}
                </span>
              </div>

              {/* Description */}
              <div style={{ marginBottom: 16 }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: 4 }}>
                  Description &amp; Specifications
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.55 }}>
                  {item.description || 'No additional notes provided. Inquire with the seller below for questions.'}
                </p>
              </div>

              {/* Seller Card */}
              <div className="detail-seller-box">
                <img 
                  src={item.seller_avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80"} 
                  alt={item.seller_name} 
                  style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{item.seller_name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.seller_role || 'Verified Student'}</div>
                </div>
                <span style={{ fontSize: '0.725rem', backgroundColor: '#ecfdf5', color: '#059669', padding: '3px 8px', borderRadius: 4, fontWeight: 700 }}>
                  Active Peer
                </span>
              </div>

              {/* Real In-Campus Chat Button */}
              <div style={{ marginTop: 16 }}>
                <button
                  className="btn-primary"
                  onClick={() => {
                    onClose();
                    if (onOpenChat) onOpenChat(item);
                  }}
                  style={{ width: '100%', padding: '12px', fontSize: '0.9rem' }}
                >
                  <MessageSquare size={17} />
                  <span>Chat &amp; Inquire with {item.seller_name}</span>
                </button>
              </div>

              {/* Make an Offer Section */}
              {item.price > 0 && !isSold && (
                <div style={{ marginTop: 14 }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: 6 }}>
                    Make an Offer / Negotiate
                  </h4>
                  {offerSent ? (
                    <div style={{ padding: 10, backgroundColor: '#ecfdf5', color: '#059669', borderRadius: 6, fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <CheckCircle2 size={16} /> Offer submitted! {item.seller_name} has received your counter-price.
                    </div>
                  ) : (
                    <form onSubmit={handleSendOffer} style={{ display: 'flex', gap: 8 }}>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Offer amount in ₹"
                        value={offerPrice}
                        onChange={e => setOfferPrice(e.target.value)}
                        style={{ fontSize: '0.85rem' }}
                      />
                      <button type="submit" className="btn-secondary-outline" style={{ width: 'auto', padding: '0 14px' }}>
                        <DollarSign size={15} />
                        <span>Send Offer</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button 
              type="button" 
              style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
              onClick={() => {
                if (window.confirm('Delete this listing from Campus Connect?')) {
                  onDeleteListing(item.id);
                  onClose();
                }
              }}
            >
              <Trash2 size={14} /> Remove Listing
            </button>

            {isOwner && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => {
                  setIsSold(!isSold);
                  if (onShowToast) {
                    onShowToast(!isSold ? 'Item marked as Sold!' : 'Item marked as Active');
                  }
                }}
                style={{ fontSize: '0.75rem', padding: '4px 8px' }}
              >
                {isSold ? 'Mark as Available' : 'Mark as Sold'}
              </button>
            )}
          </div>

          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
