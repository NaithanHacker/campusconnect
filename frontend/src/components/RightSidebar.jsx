import React from 'react';
import { Plus, Search, ShieldCheck } from 'lucide-react';
import { CAMPUS_LOCATIONS, CONDITIONS } from '../data/mockData';

export default function RightSidebar({
  onOpenCreateListing,
  onOpenWantedListing,
  listingType,
  setListingType,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedConditions,
  toggleCondition,
  selectedLocation,
  setSelectedLocation,
  onClearFilters,
  onApplyFilters
}) {
  const listingTypes = ['All', 'For Sale', 'Free', 'Wanted'];
  const categoriesList = [
    'All Categories',
    'Books',
    'Electronics',
    'Furniture',
    'Clothing',
    'Stationery',
    'Sports',
    'Bicycles',
    'Others'
  ];

  return (
    <aside className="right-sidebar">
      {/* Quick Actions */}
      <div>
        <h3 className="sidebar-section-title">Quick Actions</h3>
        <div className="quick-actions-group">
          <button className="btn-primary" onClick={onOpenCreateListing}>
            <Plus size={18} />
            <span>List an Item for Sale</span>
          </button>
          <button className="btn-secondary-outline" onClick={onOpenWantedListing}>
            <Search size={16} />
            <span>Post a Wanted Item</span>
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="filters-panel">
        <div className="sidebar-section-title">
          <span>Filters</span>
          <button className="clear-btn" onClick={onClearFilters}>Clear All</button>
        </div>

        {/* Listing Type Chips */}
        <div className="filter-group">
          <label className="filter-label">Listing Type</label>
          <div className="filter-pills-row">
            {listingTypes.map(type => (
              <button
                key={type}
                className={`filter-chip ${listingType === type ? 'active' : ''}`}
                onClick={() => setListingType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select
            className="filter-select"
            value={selectedCategory === 'All' ? 'All Categories' : selectedCategory}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedCategory(val === 'All Categories' ? 'All' : val);
            }}
          >
            {categoriesList.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="filter-group">
          <label className="filter-label">Price Range</label>
          <div className="price-inputs-row">
            <input
              type="number"
              placeholder="Min (₹)"
              className="price-input"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <span className="price-separator">–</span>
            <input
              type="number"
              placeholder="Max (₹)"
              className="price-input"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Condition Checkboxes */}
        <div className="filter-group">
          <label className="filter-label">Condition</label>
          <div className="checkbox-grid">
            {CONDITIONS.map(cond => (
              <label key={cond} className="custom-checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedConditions.includes(cond)}
                  onChange={() => toggleCondition(cond)}
                />
                <span>{cond}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Location Dropdown */}
        <div className="filter-group">
          <label className="filter-label">Location</label>
          <select
            className="filter-select"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            {CAMPUS_LOCATIONS.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Apply Filters Button */}
        <button className="apply-btn" onClick={onApplyFilters}>
          Apply Filters
        </button>
      </div>

      {/* Safety Tips Card */}
      <div className="safety-card">
        <div className="safety-header">
          <ShieldCheck size={18} />
          <span>Safety Tips</span>
        </div>
        <ul className="safety-list">
          <li>Meet in public places on campus.</li>
          <li>Inspect items before buying.</li>
          <li>Avoid sharing sensitive personal info.</li>
          <li>Report suspicious activity.</li>
        </ul>
      </div>
    </aside>
  );
}
