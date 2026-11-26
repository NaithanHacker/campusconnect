import React from 'react';
import { LayoutGrid, List, ArrowUpDown } from 'lucide-react';

export default function ListingControls({
  sortBy,
  setSortBy,
  viewMode,
  setViewMode
}) {
  return (
    <div className="listing-controls" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
      {/* Right Controls: Sort & Grid/List view */}
      <div className="listing-right-controls">
        <div className="sort-container">
          <ArrowUpDown size={14} />
          <span>Sort by</span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

        <div className="view-toggle-group">
          <button
            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid View"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List View"
          >
            <List size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
