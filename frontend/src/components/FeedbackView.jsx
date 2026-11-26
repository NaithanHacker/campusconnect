import React, { useState, useEffect } from 'react';
import { MessageSquare, Star, Send, ThumbsUp, ShieldCheck, Clock } from 'lucide-react';
import { getFeedback, addFeedback } from '../lib/api';
import { formatFeedbackTime } from '../utils/formatTime';

export default function FeedbackView({ currentUser, onShowToast }) {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState(currentUser?.name || 'Student');
  const [role, setRole] = useState(currentUser?.department || 'Student');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (currentUser?.name) {
      setName(currentUser.name);
      setRole(currentUser.department || 'Student');
    }
  }, [currentUser]);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    const res = await getFeedback();
    setReviews(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    await addFeedback({
      author_name: currentUser?.name || name,
      author_id: currentUser?.id,
      author_studentId: currentUser?.studentId,
      role: currentUser?.department || role,
      rating,
      comment: comment.trim()
    });

    window.dispatchEvent(new CustomEvent('campus_feedback_updated'));
    if (onShowToast) onShowToast('Thank you! Your feedback has been submitted.');

    setSubmitted(true);
    setComment('');
    loadFeedback();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero Banner - matching Marketplace Attachment Theme */}
      <div className="hero-banner" style={{ justifyContent: 'space-between', paddingRight: 32, marginBottom: 0, border: '1px solid #e2e8f0', flexWrap: 'wrap', gap: 16 }}>
        <img
          src="/campus-banner.jpg"
          alt="Campus grounds"
          className="hero-banner-bg"
        />
        <div className="hero-banner-gradient" />

        <div className="hero-banner-content" style={{ maxWidth: 620 }}>
          <span className="hero-tag">CAMPUS FEEDBACK &amp; REVIEWS</span>
          <h1 className="hero-title">Student Experiences. Real Peer Stories.</h1>
          <p className="hero-desc">
            Hear what students and campus seniors have to say about peer exchanges, safety, and experiences on Campus Connect.
          </p>
        </div>

        {/* Right: Campus Trust Score Badge */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: '#ffffff',
          padding: '12px 20px',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
        }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#16a34a' }}>4.9</div>
          <div>
            <div style={{ display: 'flex', color: '#f59e0b', gap: 2 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <span style={{ fontSize: '0.75rem', color: '#166534', fontWeight: 700 }}>Campus Trust Score</span>
          </div>
        </div>
      </div>

      {/* Write a Review Card */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 24,
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: 14 }}>
          Share Your Experience
        </h3>

        {submitted ? (
          <div style={{ padding: 14, backgroundColor: '#ecfdf5', color: '#065f46', borderRadius: 8, fontSize: '0.875rem' }}>
            Thank you for sharing your feedback! Your review helps build a safer campus community.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Your Rating:</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
                  >
                    <Star
                      size={20}
                      fill={star <= rating ? "#f59e0b" : "none"}
                      color={star <= rating ? "#f59e0b" : "#cbd5e1"}
                    />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              className="form-textarea"
              rows={3}
              placeholder="Tell others how quickly your item sold, the condition of books, or your experience meeting in the hostel..."
              value={comment}
              onChange={e => setComment(e.target.value)}
              required
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '10px 20px' }}>
                <Send size={16} />
                <span>Submit Feedback</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Reviews List */}
      <div className="feedback-reviews-grid">
        {reviews.map(item => (
          <div
            key={item.id}
            style={{
              backgroundColor: '#ffffff',
              padding: 20,
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: 10
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a' }}>{item.author_name}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.role}</div>
              </div>
              <div style={{ display: 'flex', color: '#f59e0b' }}>
                {[...Array(item.rating || 5)].map((_, i) => (
                  <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
            </div>

            <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5 }}>
              "{item.comment}"
            </p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontSize: '0.725rem',
              color: '#64748b',
              marginTop: 'auto',
              paddingTop: 8,
              borderTop: '1px solid #f1f5f9'
            }}>
              <Clock size={13} style={{ color: '#94a3b8', flexShrink: 0 }} />
              <span style={{ fontWeight: 500 }}>
                {formatFeedbackTime(item)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
