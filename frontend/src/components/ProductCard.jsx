import React from 'react';
import { Heart, MapPin, Clock } from 'lucide-react';

export default function ProductCard({ item, onWishlistToggle, onClickItem, viewMode = 'grid' }) {
  const formatPrice = (val) => {
    if (val === 0 || val === '0') return 'FREE';
    return `₹${Number(val).toLocaleString('en-IN')}`;
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    onWishlistToggle(item.id);
  };

  if (viewMode === 'list') {
    return (
      <div 
        className="product-card" 
        style={{ flexDirection: 'row', alignItems: 'center', padding: '12px', gap: '16px' }}
        onClick={() => onClickItem(item)}
      >
        <div style={{ width: 140, height: 100, borderRadius: 8, overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
          <img src={item.image_url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <button
            className={`wishlist-btn ${item.is_wishlisted ? 'active' : ''}`}
            onClick={handleWishlist}
            style={{ top: 6, right: 6, width: 28, height: 28 }}
          >
            <Heart size={14} />
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>{item.title}</h3>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1a68ff' }}>{formatPrice(item.price)}</span>
          </div>

          <div className="card-badges" style={{ margin: '4px 0' }}>
            <span className={`badge badge-${item.category}`}>{item.category}</span>
            <span className="badge badge-condition">{item.condition}</span>
          </div>

          <div style={{ display: 'flex', gap: 16, fontSize: '0.775rem', color: '#64748b', flexWrap: 'wrap' }}>
            <span className="meta-item"><MapPin size={13} /> {item.location}</span>
            <span className="meta-item"><Clock size={13} /> {item.time_posted}</span>
            <span style={{ fontWeight: 600, color: '#334155' }}>Seller: {item.seller_name}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-card" onClick={() => onClickItem(item)}>
      <div className="card-image-wrap">
        <img src={item.image_url} alt={item.title} className="card-image" loading="lazy" />
        <button
          className={`wishlist-btn ${item.is_wishlisted ? 'active' : ''}`}
          onClick={handleWishlist}
          title={item.is_wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={16} />
        </button>
      </div>

      <div className="card-body">
        <div className="card-price">{formatPrice(item.price)}</div>
        <h3 className="card-title" title={item.title}>{item.title}</h3>

        <div className="card-badges">
          <span className={`badge badge-${item.category}`}>{item.category}</span>
          <span className="badge badge-condition">{item.condition}</span>
        </div>

        <div className="card-meta">
          <span className="meta-item">
            <MapPin size={13} />
            <span>{item.location}</span>
          </span>
          <span className="meta-item">
            <span>{item.time_posted}</span>
          </span>
        </div>

        <div className="card-footer">
          <img 
            src={item.seller_avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"} 
            alt={item.seller_name} 
            className="seller-avatar" 
          />
          <span className="seller-name">{item.seller_name}</span>
        </div>
      </div>
    </div>
  );
}
