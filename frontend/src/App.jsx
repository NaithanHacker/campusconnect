import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MarketplaceHero from './components/MarketplaceHero';
import ListingControls from './components/ListingControls';
import ProductCard from './components/ProductCard';
import RightSidebar from './components/RightSidebar';
import CreateListingModal from './components/CreateListingModal';
import ItemDetailModal from './components/ItemDetailModal';
import DashboardView from './components/DashboardView';
import LostAndFoundView from './components/LostAndFoundView';
import FeedbackView from './components/FeedbackView';
import ProfileView from './components/ProfileView';
import SettingsView from './components/SettingsView';
import ChatModal from './components/ChatModal';
import AuthPage from './components/AuthPage';
import LandingPage from './components/LandingPage';
import Toast from './components/Toast';

import {
  getListings,
  addListing,
  deleteListing,
  toggleWishlist,
  getBackendStatus
} from './lib/api';
import { openOrCreateThread } from './data/chatService';
import { getCurrentStudent, logoutStudent } from './data/studentAuthService';
import { ShoppingBag, Search, Sparkles } from 'lucide-react';

export default function App() {
  // Current user state (persisted in localStorage via studentAuthService)
  const [currentUser, setCurrentUser] = useState(() => getCurrentStudent());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [authView, setAuthView] = useState('landing'); // 'landing' | 'login' | 'signup'

  // Handle successful student login / registration
  const handleLoginSuccess = (student) => {
    setCurrentUser(student);
    setIsAuthModalOpen(false);
  };

  // Handle student logout
  const handleLogout = () => {
    logoutStudent();
    setCurrentUser(null);
    setAuthView('landing');
    setAuthModalMode('login');
    setIsAuthModalOpen(false);
    showToast('Logged out of your student account.');
  };

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState('');
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => prev === msg ? '' : prev);
    }, 3500);
  };

  // Navigation & View State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [viewMode, setViewMode] = useState('grid');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [listingType, setListingType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('All Campus Locations');

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalType, setCreateModalType] = useState('For Sale');
  const [selectedDetailItem, setSelectedDetailItem] = useState(null);
  const [selectedLostFoundItem, setSelectedLostFoundItem] = useState(null);

  // Chat State
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [activeChatThreadId, setActiveChatThreadId] = useState(null);

  // Backend & Database status
  const [backendStatus, setBackendStatus] = useState(null);

  // Load listings from backend API
  const refreshData = async () => {
    setLoading(true);
    const [result, status] = await Promise.all([
      getListings(),
      getBackendStatus()
    ]);
    setListings(result.data || []);
    setBackendStatus(status);
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Filter listings
  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesLocation = item.location.toLowerCase().includes(q);
        const matchesSeller = item.seller_name.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCategory && !matchesLocation && !matchesSeller) {
          return false;
        }
      }

      // 2. Category
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // 3. Listing Type
      if (listingType !== 'All' && item.listing_type !== listingType) {
        return false;
      }

      // 4. Price range
      if (minPrice !== '' && item.price < Number(minPrice)) {
        return false;
      }
      if (maxPrice !== '' && item.price > Number(maxPrice)) {
        return false;
      }

      // 5. Conditions
      if (selectedConditions.length > 0) {
        const hasMatch = selectedConditions.some(cond =>
          item.condition.toLowerCase().includes(cond.toLowerCase())
        );
        if (!hasMatch) return false;
      }

      // 6. Location
      if (selectedLocation !== 'All Campus Locations' && item.location !== selectedLocation) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'popular') return (b.views_count || 0) - (a.views_count || 0);
      return 0; // default newest
    });
  }, [
    listings,
    searchQuery,
    selectedCategory,
    listingType,
    sortBy,
    minPrice,
    maxPrice,
    selectedConditions,
    selectedLocation
  ]);

  // Wishlist toggle handler
  const handleWishlistToggle = async (id) => {
    const isNowWishlisted = await toggleWishlist(id);
    setListings(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, is_wishlisted: isNowWishlisted };
      }
      return item;
    }));
    if (selectedDetailItem && selectedDetailItem.id === id) {
      setSelectedDetailItem(prev => ({ ...prev, is_wishlisted: isNowWishlisted }));
    }
    showToast(isNowWishlisted ? '❤️ Added to your Saved Wishlist!' : 'Removed from your Wishlist');
  };

  // Add listing
  const handleAddListing = async (newListing) => {
    await addListing(newListing);
    await refreshData();
    window.dispatchEvent(new CustomEvent('campus_listings_updated'));
    showToast('✨ New listing published on Campus Connect!');
  };

  // Delete listing
  const handleDeleteListing = async (id) => {
    await deleteListing(id);
    await refreshData();
    window.dispatchEvent(new CustomEvent('campus_listings_updated'));
    showToast('Listing removed successfully.');
  };

  // Start chat with seller of an item or open specific thread
  const handleStartChat = (item) => {
    if (item?.activeThreadId) {
      setActiveChatThreadId(item.activeThreadId);
      setIsChatModalOpen(true);
      return;
    }
    const res = openOrCreateThread(item, currentUser);
    setActiveChatThreadId(res.activeThreadId);
    setIsChatModalOpen(true);
  };

  // Filter helpers
  const handleToggleCondition = (cond) => {
    setSelectedConditions(prev =>
      prev.includes(cond) ? prev.filter(c => c !== cond) : [...prev, cond]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setListingType('All');
    setMinPrice('');
    setMaxPrice('');
    setSelectedConditions([]);
    setSelectedLocation('All Campus Locations');
    setSearchQuery('');
    setSortBy('newest');
    showToast('All filters cleared');
  };

  // Pre-login public Landing Page (Canva bulletin board design) & separate Auth Page
  if (!currentUser) {
    if (authView === 'landing') {
      return (
        <>
          <LandingPage
            onOpenLogin={() => setAuthView('login')}
            onOpenSignUp={() => setAuthView('signup')}
          />
          <Toast message={toastMessage} onClose={() => setToastMessage('')} />
        </>
      );
    }

    return (
      <>
        <AuthPage
          onLoginSuccess={handleLoginSuccess}
          onShowToast={showToast}
          defaultTab={authView}
          onBackToLanding={() => setAuthView('landing')}
        />
        <Toast message={toastMessage} onClose={() => setToastMessage('')} />
      </>
    );
  }

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        onNavigateToProfile={() => setActiveTab('profile')}
        onOpenChat={() => setIsChatModalOpen(true)}
        onOpenAuthModal={() => {
          setAuthModalMode('login');
          setIsAuthModalOpen(true);
        }}
        onLogout={handleLogout}
        onShowToast={showToast}
      />

      <div className="main-wrapper">
        {/* Left Navigation Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Center Content */}
        <main className="center-content">
          {activeTab === 'marketplace' && (
            <>
              {/* Hero Banner */}
              <MarketplaceHero />

              {/* Sort & View Mode Controls */}
              <ListingControls
                sortBy={sortBy}
                setSortBy={setSortBy}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />

              {/* Listings Grid / List */}
              {filteredListings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <Search size={32} />
                  </div>
                  <h3 className="empty-state-title">No listings found</h3>
                  <p className="empty-state-desc">
                    Try adjusting your filters, price range, or search keyword to see more campus items.
                  </p>
                  <button className="btn-secondary" onClick={handleClearFilters}>
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className={viewMode === 'grid' ? 'listings-grid' : 'listings-list'}>
                  {filteredListings.map(item => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onWishlistToggle={handleWishlistToggle}
                      onClickItem={setSelectedDetailItem}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'dashboard' && (
            <DashboardView
              currentUser={currentUser}
              listings={listings}
              onNavigateToTab={(tab) => setActiveTab(tab)}
              onOpenCreateListing={() => {
                setCreateModalType('For Sale');
                setIsCreateModalOpen(true);
              }}
              onOpenReportLost={() => {
                setActiveTab('lost_found');
              }}
              onOpenReportFound={() => {
                setActiveTab('lost_found');
              }}
              onShowToast={showToast}
              onClickReportedItem={(item) => {
                setSelectedLostFoundItem(item);
                setActiveTab('lost_found');
              }}
            />
          )}

          {activeTab === 'lost_found' && (
            <LostAndFoundView
              currentUser={currentUser}
              onShowToast={showToast}
              initialSelectedItem={selectedLostFoundItem}
              onClearInitialItem={() => setSelectedLostFoundItem(null)}
              onOpenChat={handleStartChat}
            />
          )}

          {activeTab === 'feedback' && (
            <FeedbackView currentUser={currentUser} onShowToast={showToast} />
          )}

          {activeTab === 'profile' && currentUser && (
            <ProfileView
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              listings={listings}
              onWishlistToggle={handleWishlistToggle}
              onClickItem={setSelectedDetailItem}
              onDeleteListing={handleDeleteListing}
              onShowToast={showToast}
              onLogout={handleLogout}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView onConfigUpdated={refreshData} />
          )}
        </main>

        {/* Right Sidebar - Active on Marketplace view */}
        {activeTab === 'marketplace' && (
          <RightSidebar
            onOpenCreateListing={() => {
              setCreateModalType('For Sale');
              setIsCreateModalOpen(true);
            }}
            onOpenWantedListing={() => {
              setCreateModalType('Wanted');
              setIsCreateModalOpen(true);
            }}
            listingType={listingType}
            setListingType={setListingType}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            selectedConditions={selectedConditions}
            toggleCondition={handleToggleCondition}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            onClearFilters={handleClearFilters}
            onApplyFilters={() => {
              showToast('Filters applied');
            }}
          />
        )}
      </div>

      {/* Modals */}
      <CreateListingModal
        isOpen={isCreateModalOpen}
        defaultType={createModalType}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleAddListing}
        currentUser={currentUser}
      />

      <ItemDetailModal
        item={selectedDetailItem}
        isOpen={Boolean(selectedDetailItem)}
        onClose={() => setSelectedDetailItem(null)}
        onWishlistToggle={handleWishlistToggle}
        onDeleteListing={handleDeleteListing}
        onOpenChat={handleStartChat}
        onShowToast={showToast}
        currentUser={currentUser}
      />

      {/* Campus Chat Messenger */}
      <ChatModal
        isOpen={isChatModalOpen}
        onClose={() => setIsChatModalOpen(false)}
        currentUser={currentUser}
        initialThreadId={activeChatThreadId}
        onShowToast={showToast}
      />

      {/* Global Toast */}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
