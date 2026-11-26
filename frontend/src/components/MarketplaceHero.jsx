import React from 'react';

export default function MarketplaceHero() {
  return (
    <div className="hero-banner">
      {/* University Campus Walkway Background matching the campus building */}
      <img
        src="/campus-banner.jpg"
        alt="Campus grounds"
        className="hero-banner-bg"
      />
      <div className="hero-banner-gradient" />
      <div className="hero-banner-content">
        <span className="hero-tag">CAMPUS MARKETPLACE</span>
        <h1 className="hero-title">Buy. Sell. Reuse. Support Students.</h1>
        <p className="hero-desc">
          Find great deals from your campus community or list your own items easily.
        </p>
      </div>
    </div>
  );
}
