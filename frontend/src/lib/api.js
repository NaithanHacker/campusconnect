// ============================================================================
// Campus Connect - Node.js & PostgreSQL REST API Client
// ============================================================================

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

/**
 * Helper to build the full API URL.
 * When VITE_API_URL is set, points to that host (e.g. http://localhost:5000/api)
 * In production when served by Express, relative /api paths work automatically.
 */
function getUrl(endpoint) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (API_BASE_URL) {
    return `${API_BASE_URL}${cleanEndpoint}`;
  }
  return cleanEndpoint;
}

// ----------------------------------------------------------------------------
// Backend Server & Database Status
// ----------------------------------------------------------------------------
export async function getBackendStatus() {
  try {
    const res = await fetch(getUrl('/api/health'), { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('Server returned ' + res.status);
    const data = await res.json();
    return {
      isOnline: true,
      service: data.service,
      database: data.database,
      isPostgres: (data.database || '').includes('PostgreSQL')
    };
  } catch (err) {
    return {
      isOnline: false,
      service: 'Campus Connect Backend (Offline / Local Mode)',
      database: 'Local Browser Cache',
      isPostgres: false,
      error: err.message
    };
  }
}

// ----------------------------------------------------------------------------
// Marketplace Listings
// ----------------------------------------------------------------------------
export async function getListings(params = {}) {
  try {
    const queryParams = new URLSearchParams();
    if (params.category && params.category !== 'All') queryParams.append('category', params.category);
    if (params.type && params.type !== 'All') queryParams.append('type', params.type);
    if (params.search) queryParams.append('search', params.search);
    if (params.userId) queryParams.append('userId', params.userId);

    const res = await fetch(getUrl(`/api/listings?${queryParams.toString()}`));
    if (!res.ok) throw new Error('Failed to fetch listings: ' + res.statusText);
    const result = await res.json();
    return { data: result.data || [], source: result.source || 'api' };
  } catch (err) {
    console.warn('API getListings error, using cached data:', err);
    // Fallback to local storage
    const local = localStorage.getItem('campus_marketplace_listings');
    if (local) {
      try {
        return { data: JSON.parse(local), source: 'local' };
      } catch (e) {}
    }
    return { data: [], source: 'offline', error: err.message };
  }
}

export async function addListing(itemData) {
  try {
    const res = await fetch(getUrl('/api/listings'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData)
    });
    const result = await res.json();
    if (!res.ok || !result.success) {
      throw new Error(result.error || 'Failed to create listing');
    }

    // Trigger local update event
    window.dispatchEvent(new CustomEvent('campus_listings_updated'));
    return { success: true, item: result.item, source: result.source };
  } catch (err) {
    console.error('API addListing error:', err);
    return { success: false, error: err.message };
  }
}

export async function deleteListing(id) {
  try {
    const res = await fetch(getUrl(`/api/listings/${id}`), {
      method: 'DELETE'
    });
    const result = await res.json();
    window.dispatchEvent(new CustomEvent('campus_listings_updated'));
    return result;
  } catch (err) {
    console.error('API deleteListing error:', err);
    return { success: false, error: err.message };
  }
}

export async function toggleWishlist(listingId, userId) {
  try {
    const res = await fetch(getUrl(`/api/listings/${listingId}/wishlist`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    return await res.json();
  } catch (err) {
    console.error('API toggleWishlist error:', err);
    return { success: false, error: err.message };
  }
}

// ----------------------------------------------------------------------------
// Lost & Found
// ----------------------------------------------------------------------------
export async function getLostAndFound(params = {}) {
  try {
    const queryParams = new URLSearchParams();
    if (params.type && params.type !== 'All') queryParams.append('type', params.type);
    if (params.category && params.category !== 'All') queryParams.append('category', params.category);
    if (params.search) queryParams.append('search', params.search);

    const res = await fetch(getUrl(`/api/lost-and-found?${queryParams.toString()}`));
    if (!res.ok) throw new Error('Failed to fetch Lost & Found: ' + res.statusText);
    const result = await res.json();
    return { data: result.data || [], source: result.source || 'api' };
  } catch (err) {
    console.warn('API getLostAndFound error, fallback to local storage:', err);
    const local = localStorage.getItem('campus_laf_items');
    if (local) {
      try {
        return { data: JSON.parse(local), source: 'local' };
      } catch (e) {}
    }
    return { data: [], source: 'offline', error: err.message };
  }
}

export async function addLostAndFound(itemData) {
  try {
    const res = await fetch(getUrl('/api/lost-and-found'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData)
    });
    const result = await res.json();
    if (!res.ok || !result.success) {
      throw new Error(result.error || 'Failed to submit notice');
    }
    window.dispatchEvent(new CustomEvent('campus_laf_updated'));
    return { success: true, item: result.item, source: result.source };
  } catch (err) {
    console.error('API addLostAndFound error:', err);
    return { success: false, error: err.message };
  }
}

export async function updateLostAndFoundStatus(id, newStatus) {
  try {
    const res = await fetch(getUrl(`/api/lost-and-found/${id}/status`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    const result = await res.json();
    window.dispatchEvent(new CustomEvent('campus_laf_updated'));
    return result;
  } catch (err) {
    console.error('API updateLostAndFoundStatus error:', err);
    return { success: false, error: err.message };
  }
}

// ----------------------------------------------------------------------------
// Feedback
// ----------------------------------------------------------------------------
export async function getFeedback() {
  try {
    const res = await fetch(getUrl('/api/feedback'));
    if (!res.ok) throw new Error('Failed to fetch feedback: ' + res.statusText);
    const result = await res.json();
    return { data: result.data || [], source: result.source || 'api' };
  } catch (err) {
    console.warn('API getFeedback error:', err);
    const local = localStorage.getItem('campus_feedback_items');
    if (local) {
      try {
        return { data: JSON.parse(local), source: 'local' };
      } catch (e) {}
    }
    return { data: [], source: 'offline', error: err.message };
  }
}

export async function addFeedback(feedbackData) {
  try {
    const res = await fetch(getUrl('/api/feedback'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedbackData)
    });
    const result = await res.json();
    if (!res.ok || !result.success) {
      throw new Error(result.error || 'Failed to submit feedback');
    }
    window.dispatchEvent(new CustomEvent('campus_feedback_updated'));
    return { success: true, item: result.item, source: result.source };
  } catch (err) {
    console.error('API addFeedback error:', err);
    return { success: false, error: err.message };
  }
}

export async function upvoteFeedback(id) {
  try {
    const res = await fetch(getUrl(`/api/feedback/${id}/upvote`), {
      method: 'POST'
    });
    return await res.json();
  } catch (err) {
    console.error('API upvoteFeedback error:', err);
    return { success: false, error: err.message };
  }
}

// ----------------------------------------------------------------------------
// Local Data Helper
// ----------------------------------------------------------------------------
export function resetLocalData() {
  localStorage.removeItem('campus_marketplace_listings');
  localStorage.removeItem('campus_laf_items');
  localStorage.removeItem('campus_feedback_items');
  window.dispatchEvent(new CustomEvent('campus_listings_updated'));
  window.dispatchEvent(new CustomEvent('campus_laf_updated'));
  window.dispatchEvent(new CustomEvent('campus_feedback_updated'));
}
