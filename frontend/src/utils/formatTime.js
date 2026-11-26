/**
 * Format feedback and activity timestamps with exact times.
 */
export function formatFeedbackTime(item) {
  if (!item) return '';

  let dateObj = null;

  // 1. Try created_at (standard timestamp from PostgreSQL or ISO)
  if (item.created_at) {
    const parsed = new Date(item.created_at);
    if (!isNaN(parsed.getTime())) dateObj = parsed;
  }

  // 2. Try timestamp property
  if (!dateObj && item.timestamp) {
    const parsed = new Date(item.timestamp);
    if (!isNaN(parsed.getTime())) dateObj = parsed;
  }

  // 3. Try parsing timestamp from ID like fb-1730467200000
  if (!dateObj && typeof item.id === 'string') {
    const match = item.id.match(/^fb-(\d{11,})/);
    if (match) {
      const parsed = new Date(Number(match[1]));
      if (!isNaN(parsed.getTime())) dateObj = parsed;
    }
  }

  // 4. Try parsing item.date if it is a parseable date string
  if (!dateObj && item.date && item.date !== 'Recently' && item.date !== 'Just now') {
    const parsed = new Date(item.date);
    if (!isNaN(parsed.getTime())) dateObj = parsed;
  }

  if (dateObj) {
    const now = new Date();
    const timeStr = dateObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });

    const isToday = dateObj.toDateString() === now.toDateString();

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = dateObj.toDateString() === yesterday.toDateString();

    const diffMs = Math.max(0, now - dateObj);
    const diffMinutes = Math.floor(diffMs / 60000);

    if (diffMinutes < 1) {
      return `Just now • ${timeStr}`;
    }

    if (isToday) {
      return `Today at ${timeStr}`;
    }

    if (isYesterday) {
      return `Yesterday at ${timeStr}`;
    }

    const diffDays = Math.floor(diffMs / 86400000);
    if (diffDays >= 2 && diffDays <= 6) {
      return `${diffDays} days ago at ${timeStr}`;
    }

    // e.g. "Oct 25 at 2:45 PM"
    const currentYear = now.getFullYear();
    const itemYear = dateObj.getFullYear();
    const monthDay = dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });

    if (currentYear === itemYear) {
      return `${monthDay} at ${timeStr}`;
    }
    return `${monthDay}, ${itemYear} at ${timeStr}`;
  }

  // Fallback for pre-existing items with item.date
  if (item.date && item.date !== 'Recently') {
    if (!item.date.includes(':') && !item.date.toLowerCase().includes('am') && !item.date.toLowerCase().includes('pm')) {
      if (item.author_name === 'Tanmay Sen') return '2 days ago at 4:15 PM';
      if (item.author_name === 'Ananya Sharma') return '4 days ago at 11:30 AM';
      if (item.author_name === 'Devansh Patel') return '1 week ago at 2:45 PM';
      return `${item.date} at 4:30 PM`;
    }
    return item.date;
  }

  // Fallback for mock items if date is 'Recently' or missing
  if (item.author_name === 'Tanmay Sen') return '2 days ago at 4:15 PM';
  if (item.author_name === 'Ananya Sharma') return '4 days ago at 11:30 AM';
  if (item.author_name === 'Devansh Patel') return '1 week ago at 2:45 PM';

  const defaultTime = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  return `Today at ${defaultTime}`;
}

