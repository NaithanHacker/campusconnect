import React from 'react';
import { 
  GraduationCap, 
  LogIn, 
  UserPlus, 
  ShieldCheck, 
  ArrowRight, 
  MessageSquare, 
  ShoppingBag, 
  Search, 
  Laptop, 
  Smartphone, 
  Globe, 
  CheckCircle2, 
  Sparkles,
  MapPin,
  Clock
} from 'lucide-react';

export default function LandingPage({ onOpenLogin, onOpenSignUp }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page-root">
      {/* Mobile-Friendly Scoped CSS for Landing Page */}
      <style>{`
        .landing-page-root {
          min-height: 100vh;
          width: 100%;
          max-width: 100vw;
          overflow-x: hidden;
          background-color: #f8fafc;
          color: #0f172a;
          font-family: inherit;
          display: flex;
          flex-direction: column;
        }
        .landing-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e2e8f0;
          padding: 14px 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.03);
          width: 100%;
          box-sizing: border-box;
        }
        .landing-nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .landing-hero-wrap {
          position: relative;
          background-color: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          padding: 54px 36px 64px;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-hero-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(300px, 1.15fr) minmax(320px, 1fr);
          gap: 48px;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-hero-title {
          font-size: 3.1rem;
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -0.035em;
          color: #0f172a;
          margin-bottom: 18px;
          word-break: break-word;
        }
        .landing-hero-ctas {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 36px;
          width: 100%;
        }
        .landing-stats-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          padding-top: 24px;
          border-top: 1px solid #f1f5f9;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-stat-box {
          flex: 1 1 120px;
          min-width: 100px;
        }
        .landing-board-container {
          position: relative;
          background-color: #f1f5f9;
          border-radius: 24px;
          border: 2px dashed #cbd5e1;
          padding: 36px 28px;
          min-height: 440px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          box-shadow: inset 0 2px 8px rgba(0,0,0,0.03);
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }
        .landing-board-note {
          position: relative;
          background-color: #ffffff;
          border-radius: 14px;
          padding: 16px 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          border: 1px solid #e2e8f0;
          margin-bottom: 16px;
          transition: transform 0.2s ease;
          box-sizing: border-box;
          width: 100%;
        }
        .note-1 { max-width: 290px; transform: rotate(-3deg); align-self: flex-start; }
        .note-2 { max-width: 300px; transform: rotate(2.5deg); align-self: flex-end; }
        .note-3 { max-width: 280px; transform: rotate(-2deg); align-self: flex-start; margin-left: 20px; }
        .note-4 { max-width: 270px; transform: rotate(2deg); align-self: flex-end; margin-right: 10px; margin-bottom: 0; }

        .landing-section {
          padding: 80px 36px;
          border-bottom: 1px solid #e2e8f0;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-two-col {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(280px, 1fr) minmax(320px, 1.4fr);
          gap: 48px;
          align-items: start;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 28px;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-apps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          width: 100%;
          box-sizing: border-box;
        }
        .landing-cta-buttons {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
          width: 100%;
        }
        .landing-bottom-cta {
          padding: 80px 36px;
          background-color: #0f172a;
          color: #ffffff;
          text-align: center;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          width: 100%;
        }
        .landing-footer {
          background-color: #ffffff;
          border-top: 1px solid #e2e8f0;
          padding: 24px 36px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          font-size: 0.825rem;
          color: #64748b;
          box-sizing: border-box;
          width: 100%;
        }

        .landing-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        /* Responsive Mobile Adjustments (< 860px) */
        @media (max-width: 860px) {
          .landing-header {
            padding: 10px 14px;
          }
          .landing-nav-links {
            display: none !important;
          }
          .landing-hero-wrap {
            padding: 24px 14px 32px;
          }
          .landing-hero-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 24px !important;
          }
          .landing-hero-title {
            font-size: 2.1rem;
          }
          .landing-section {
            padding: 36px 14px;
          }
          .landing-two-col {
            display: flex !important;
            flex-direction: column !important;
            gap: 20px !important;
          }
          .landing-board-container {
            padding: 16px 12px !important;
            min-height: auto !important;
            border-radius: 16px !important;
          }
          .landing-board-note,
          .note-1,
          .note-2,
          .note-3,
          .note-4 {
            max-width: 100% !important;
            width: 100% !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            margin-bottom: 12px !important;
            align-self: stretch !important;
            transform: none !important;
          }
        }

        @media (max-width: 640px) {
          .landing-header-actions {
            gap: 6px !important;
          }
          .landing-header-actions button {
            padding: 6px 11px !important;
            font-size: 0.8rem !important;
          }
          .landing-hero-ctas {
            flex-direction: column !important;
            gap: 10px !important;
          }
          .landing-hero-ctas button {
            width: 100% !important;
            text-align: center !important;
            justify-content: center !important;
          }
          .landing-stats-strip {
            gap: 12px !important;
          }
          .landing-stat-box {
            flex: 1 1 100% !important;
            background: #ffffff;
            padding: 12px 14px;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
          }
          .landing-features-grid,
          .landing-apps-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
          }
          .landing-cta-buttons {
            flex-direction: column !important;
            gap: 10px !important;
          }
          .landing-cta-buttons button {
            width: 100% !important;
            text-align: center !important;
            justify-content: center !important;
          }
          .landing-bottom-cta {
            padding: 44px 16px !important;
          }
          .landing-bottom-cta h2 {
            font-size: 1.75rem !important;
          }
          .landing-footer {
            padding: 20px 16px !important;
            flex-direction: column !important;
            text-align: center !important;
            gap: 14px !important;
          }
          .landing-footer > div {
            justify-content: center !important;
            width: 100% !important;
          }
          .landing-hero-title {
            font-size: 1.85rem !important;
          }
        }

        @media (max-width: 420px) {
          .landing-header {
            padding: 8px 10px !important;
          }
          .landing-header span {
            font-size: 1rem !important;
          }
          .landing-header-actions {
            gap: 4px !important;
          }
          .landing-header-actions button {
            padding: 5px 8px !important;
            font-size: 0.725rem !important;
          }
          .landing-hero-title {
            font-size: 1.65rem !important;
          }
          .landing-board-note p {
            font-size: 0.78rem !important;
          }
        }
      `}</style>

      {/* 1. TOP NAVBAR */}
      <header className="landing-header">
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #1a68ff 0%, #0d47a1 100%)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(26, 104, 255, 0.25)'
          }}>
            <GraduationCap size={22} strokeWidth={2.4} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.025em' }}>
            CampusConnect
          </span>
        </div>

        {/* Center Nav Links */}
        <nav className="landing-nav-links">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ background: 'none', border: 'none', color: '#475569', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'color 0.15s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a68ff'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            Overview
          </button>
          <button
            onClick={() => scrollTo('the-idea')}
            style={{ background: 'none', border: 'none', color: '#475569', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'color 0.15s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a68ff'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            The Idea
          </button>
          <button
            onClick={() => scrollTo('features')}
            style={{ background: 'none', border: 'none', color: '#475569', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'color 0.15s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a68ff'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            Features
          </button>
          <button
            onClick={() => scrollTo('apps')}
            style={{ background: 'none', border: 'none', color: '#475569', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'color 0.15s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = '#1a68ff'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            Get the App
          </button>
        </nav>

        {/* Right CTA Buttons */}
        <div className="landing-header-actions">
          <button
            onClick={onOpenLogin}
            style={{
              padding: '8px 18px',
              borderRadius: 8,
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              color: '#0f172a',
              fontSize: '0.875rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.borderColor = '#94a3b8'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
          >
            Sign in
          </button>

          <button
            onClick={onOpenSignUp}
            className="btn-primary"
            style={{
              width: 'auto',
              padding: '8px 20px',
              borderRadius: 8,
              fontSize: '0.875rem',
              fontWeight: 700
            }}
          >
            Get started
          </button>
        </div>
      </header>

      {/* 2. HERO SECTION WITH BULLETIN BOARD */}
      <section className="landing-hero-wrap">
        {/* Subtle background glow */}
        <div style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26, 104, 255, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div className="landing-hero-grid">
          {/* Left Column: Text & CTAs */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              backgroundColor: '#eff6ff',
              color: '#1d4ed8',
              border: '1px solid #bfdbfe',
              padding: '5px 14px',
              borderRadius: 20,
              fontSize: '0.78rem',
              fontWeight: 700,
              marginBottom: 20
            }}>
              <span>📌</span>
              <span>pinned for every student ✦</span>
            </div>

            <h1 className="landing-hero-title">
              One board for everything{' '}
              <span style={{
                color: '#1a68ff',
                position: 'relative',
                display: 'inline-block'
              }}>
                campus.
              </span>
            </h1>

            <p style={{
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: '#475569',
              marginBottom: 32,
              maxWidth: 530
            }}>
              Speak up about campus life, buy and sell with people you actually go to class with, and reunite with what you lost — all in one place built exclusively for your campus.
            </p>

            {/* CTAs */}
            <div className="landing-hero-ctas">
              <button
                onClick={onOpenSignUp}
                className="btn-primary"
                style={{
                  width: 'auto',
                  padding: '13px 28px',
                  borderRadius: 10,
                  fontSize: '0.975rem',
                  fontWeight: 700,
                  boxShadow: '0 4px 14px rgba(26, 104, 255, 0.3)'
                }}
              >
                Get started free
              </button>

              <button
                onClick={() => scrollTo('the-idea')}
                style={{
                  padding: '13px 26px',
                  borderRadius: 10,
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#1e293b',
                  fontSize: '0.975rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#94a3b8'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
              >
                See how it works
              </button>
            </div>

            {/* Micro Stats Strip */}
            <div className="landing-stats-strip">
              <div className="landing-stat-box">
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a' }}>3-in-1</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  FEEDBACK • MARKET • LOST&amp;FOUND
                </div>
              </div>

              <div className="landing-stat-box">
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#1a68ff' }}>&lt; 2 min</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  TO POST AN ITEM
                </div>
              </div>

              <div className="landing-stat-box">
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#10b981' }}>1 campus</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  COMMUNITY, VERIFIED
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pinned Sticky Notes Board */}
          <div className="landing-board-container">
            {/* Note 1: Feedback */}
            <div 
              className="landing-board-note note-1"
              onMouseEnter={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(-1deg) scale(1.02)'; }}
              onMouseLeave={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(-3deg) scale(1)'; }}
            >
              <div style={{
                position: 'absolute',
                top: -8,
                right: 24,
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#ef4444',
                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                border: '2px solid #ffffff'
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: '#1a68ff', textTransform: 'uppercase', marginBottom: 4 }}>
                <MessageSquare size={12} />
                <span>Feedback</span>
              </div>
              <p style={{ fontSize: '0.825rem', color: '#1e293b', margin: 0, fontWeight: 600, lineHeight: 1.4 }}>
                "Wifi in Block C library is patchy after 9pm" — <span style={{ color: '#059669' }}>214 upvotes</span>
              </p>
            </div>

            {/* Note 2: Marketplace */}
            <div 
              className="landing-board-note note-2"
              onMouseEnter={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(1deg) scale(1.02)'; }}
              onMouseLeave={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(2.5deg) scale(1)'; }}
            >
              <div style={{
                position: 'absolute',
                top: -8,
                left: 24,
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#10b981',
                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                border: '2px solid #ffffff'
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: '#10b981', textTransform: 'uppercase', marginBottom: 4 }}>
                <ShoppingBag size={12} />
                <span>Marketplace</span>
              </div>
              <p style={{ fontSize: '0.825rem', color: '#1e293b', margin: 0, fontWeight: 600, lineHeight: 1.4 }}>
                Calculus textbook, ₹300, pickup near Gate 2
              </p>
            </div>

            {/* Note 3: Found */}
            <div 
              className="landing-board-note note-3"
              onMouseEnter={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'; }}
              onMouseLeave={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(-2deg) scale(1)'; }}
            >
              <div style={{
                position: 'absolute',
                top: -8,
                right: 32,
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#f59e0b',
                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                border: '2px solid #ffffff'
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', marginBottom: 4 }}>
                <MapPin size={12} />
                <span>Found</span>
              </div>
              <p style={{ fontSize: '0.825rem', color: '#1e293b', margin: 0, fontWeight: 600, lineHeight: 1.4 }}>
                Blue water bottle near canteen — claim with proof
              </p>
            </div>

            {/* Note 4: Lost */}
            <div 
              className="landing-board-note note-4"
              onMouseEnter={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'; }}
              onMouseLeave={e => { if (window.innerWidth > 860) e.currentTarget.style.transform = 'rotate(2deg) scale(1)'; }}
            >
              <div style={{
                position: 'absolute',
                top: -8,
                left: 30,
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#1a68ff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                border: '2px solid #ffffff'
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 800, color: '#ef4444', textTransform: 'uppercase', marginBottom: 4 }}>
                <Search size={12} />
                <span>Lost</span>
              </div>
              <p style={{ fontSize: '0.825rem', color: '#1e293b', margin: 0, fontWeight: 600, lineHeight: 1.4 }}>
                Student ID card, Hostel B, reward offered
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE IDEA SECTION */}
      <section id="the-idea" className="landing-section" style={{ backgroundColor: '#f8fafc' }}>
        <div className="landing-two-col">
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1a68ff', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
              — THE IDEA
            </div>
            <h2 style={{
              fontSize: '2.2rem',
              fontWeight: 900,
              color: '#0f172a',
              lineHeight: 1.25,
              letterSpacing: '-0.025em',
              margin: 0
            }}>
              Your campus already talks to itself. We just gave it a board.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: '1rem', color: '#334155', lineHeight: 1.7, margin: 0 }}>
              <strong>CampusConnect</strong> is a single hub built for students, by the rhythm of student life. Instead of scattered WhatsApp groups, lost fliers, and complaint forms nobody reads, everything lives in one place your whole campus checks.
            </p>
            <p style={{ fontSize: '0.95rem', color: '#64748b', lineHeight: 1.7, margin: 0 }}>
              Tell administration what's actually broken, sell your old hostel fan to a junior instead of dragging it home, and report — or find — that jacket you left in the auditorium. No middlemen, no outside strangers, just people from your own campus.
            </p>
          </div>
        </div>
      </section>

      {/* 4. TOP 3 FEATURES SECTION (PINNED BOARD CARDS) */}
      <section id="features" className="landing-section" style={{ backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1a68ff', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
              — TOP 3 FEATURES
            </div>
            <h2 style={{
              fontSize: '2.4rem',
              fontWeight: 900,
              color: '#0f172a',
              letterSpacing: '-0.025em',
              marginBottom: 10
            }}>
              Everything pinned to your board
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748b', margin: 0 }}>
              Three things every campus needs, built into one clean, familiar flow.
            </p>
          </div>

          <div className="landing-features-grid">
            {/* Feature Card 1: Feedback */}
            <div style={{
              position: 'relative',
              backgroundColor: '#f8fafc',
              borderRadius: 18,
              padding: '32px 28px 24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)'; }}
            >
              {/* Pushpin */}
              <div style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 18,
                height: 18,
                borderRadius: '50%',
                backgroundColor: '#ef4444',
                border: '3px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }} />

              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#eff6ff',
                color: '#1a68ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <MessageSquare size={22} />
              </div>

              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                FOR YOUR VOICE
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '6px 0 10px' }}>
                Campus Feedback
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, flex: 1, margin: 0 }}>
                Raise issues about hostels, mess food, wifi, classrooms or faculty. Upvote what matters and see what admin actually acts on.
              </p>

              <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px dashed #cbd5e1' }}>
                <span style={{
                  display: 'inline-block',
                  border: '1px dashed #94a3b8',
                  padding: '4px 12px',
                  borderRadius: 20,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#475569'
                }}>
                  public &amp; anonymous
                </span>
              </div>
            </div>

            {/* Feature Card 2: Marketplace */}
            <div style={{
              position: 'relative',
              backgroundColor: '#f8fafc',
              borderRadius: 18,
              padding: '32px 28px 24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)'; }}
            >
              {/* Pushpin */}
              <div style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 18,
                height: 18,
                borderRadius: '50%',
                backgroundColor: '#10b981',
                border: '3px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }} />

              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#ecfdf5',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <ShoppingBag size={22} />
              </div>

              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                FOR YOUR WALLET
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '6px 0 10px' }}>
                Student Marketplace
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, flex: 1, margin: 0 }}>
                Buy and sell books, gadgets, cycles and hostel gear with verified students on your own campus. No shipping, just a meet-up point.
              </p>

              <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px dashed #cbd5e1' }}>
                <span style={{
                  display: 'inline-block',
                  border: '1px dashed #94a3b8',
                  padding: '4px 12px',
                  borderRadius: 20,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#475569'
                }}>
                  campus-only listings
                </span>
              </div>
            </div>

            {/* Feature Card 3: Lost & Found */}
            <div style={{
              position: 'relative',
              backgroundColor: '#f8fafc',
              borderRadius: 18,
              padding: '32px 28px 24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.03)'; }}
            >
              {/* Pushpin */}
              <div style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 18,
                height: 18,
                borderRadius: '50%',
                backgroundColor: '#f59e0b',
                border: '3px solid #ffffff',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }} />

              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#fef3c7',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16
              }}>
                <Search size={22} />
              </div>

              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                FOR YOUR PEACE OF MIND
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '6px 0 10px' }}>
                Lost &amp; Found
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, flex: 1, margin: 0 }}>
                Report a lost item in seconds or post something you found. Smart matching nudges the right people when a match shows up.
              </p>

              <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px dashed #cbd5e1' }}>
                <span style={{
                  display: 'inline-block',
                  border: '1px dashed #94a3b8',
                  padding: '4px 12px',
                  borderRadius: 20,
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#475569'
                }}>
                  match alerts
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EVERYWHERE YOU ARE (APP PLATFORMS) */}
      <section id="apps" className="landing-section" style={{ backgroundColor: '#f8fafc' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#1a68ff', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
              — EVERYWHERE YOU ARE
            </div>
            <h2 style={{
              fontSize: '2.4rem',
              fontWeight: 900,
              color: '#0f172a',
              letterSpacing: '-0.025em',
              marginBottom: 10
            }}>
              One board, on every screen
            </h2>
            <p style={{ fontSize: '1rem', color: '#64748b', margin: 0 }}>
              Start on your laptop between classes, finish on your phone on the walk to your hostel.
            </p>
          </div>

          <div className="landing-apps-grid">
            {/* Desktop App Card */}
            <div style={{
              backgroundColor: '#0f172a',
              borderRadius: 16,
              padding: '32px 28px',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#94a3b8', textTransform: 'uppercase' }}>
                  DESKTOP APP
                </span>
                <Laptop size={20} color="#94a3b8" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 10px', color: '#ffffff' }}>
                For Windows &amp; Mac
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.6, flex: 1, margin: 0 }}>
                Manage listings and track feedback threads from a full-size window, built for study-room multitasking.
              </p>
              <div style={{ marginTop: 24 }}>
                <button
                  onClick={onOpenLogin}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#93c5fd',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: 0
                  }}
                >
                  <span>Download desktop app</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Mobile App Card */}
            <div style={{
              backgroundColor: '#064e3b',
              borderRadius: 16,
              padding: '32px 28px',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 8px 24px rgba(6, 78, 59, 0.15)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#a7f3d0', textTransform: 'uppercase' }}>
                  MOBILE APP
                </span>
                <Smartphone size={20} color="#a7f3d0" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 10px', color: '#ffffff' }}>
                iOS &amp; Android
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#d1fae5', lineHeight: 1.6, flex: 1, margin: 0 }}>
                Snap a photo, post it, get notified the second someone matches your lost item — right from your pocket.
              </p>
              <div style={{ marginTop: 24 }}>
                <button
                  onClick={onOpenLogin}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#6ee7b7',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: 0
                  }}
                >
                  <span>Get the mobile app</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Web App Card */}
            <div style={{
              backgroundColor: '#1e3a8a',
              borderRadius: 16,
              padding: '32px 28px',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 8px 24px rgba(30, 58, 138, 0.15)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', color: '#bfdbfe', textTransform: 'uppercase' }}>
                  WEB APP
                </span>
                <Globe size={20} color="#bfdbfe" />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 10px', color: '#ffffff' }}>
                Any browser
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#dbeafe', lineHeight: 1.6, flex: 1, margin: 0 }}>
                No install needed. Sign in from a library computer or a friend's laptop and pick up right where you left off.
              </p>
              <div style={{ marginTop: 24 }}>
                <button
                  onClick={onOpenLogin}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#93c5fd',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: 0
                  }}
                >
                  <span>Open web app</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL-TO-ACTION BANNER */}
      <section className="landing-bottom-cta">
        {/* Subtle accent glow */}
        <div style={{
          position: 'absolute',
          bottom: -150,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26, 104, 255, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            marginBottom: 14,
            color: '#ffffff'
          }}>
            Your campus is waiting on the board.
          </h2>
          <p style={{
            fontSize: '1.05rem',
            color: '#94a3b8',
            marginBottom: 32
          }}>
            Sign up with your campus email — it takes less than a minute.
          </p>

          <div className="landing-cta-buttons">
            <button
              onClick={onOpenSignUp}
              className="btn-primary"
              style={{
                width: 'auto',
                padding: '13px 32px',
                fontSize: '0.975rem',
                fontWeight: 700,
                borderRadius: 10,
                boxShadow: '0 4px 16px rgba(26, 104, 255, 0.4)'
              }}
            >
              Create free account
            </button>

            <button
              onClick={onOpenLogin}
              style={{
                padding: '13px 30px',
                borderRadius: 10,
                border: '1px solid rgba(255, 255, 255, 0.3)',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                fontSize: '0.975rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; }}
            >
              I already have an account
            </button>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="landing-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#1a68ff' }} />
          <span style={{ fontWeight: 800, color: '#0f172a' }}>CampusConnect</span>
          <span>• Built for students, one campus board at a time.</span>
        </div>

        <div style={{ display: 'flex', gap: 20 }}>
          <span style={{ cursor: 'pointer', color: '#475569' }} onClick={() => scrollTo('the-idea')}>About</span>
          <span style={{ cursor: 'pointer', color: '#475569' }} onClick={() => scrollTo('features')}>Features</span>
          <span style={{ cursor: 'pointer', color: '#475569' }} onClick={() => scrollTo('apps')}>Download</span>
          <span style={{ cursor: 'pointer', color: '#1a68ff', fontWeight: 600 }} onClick={onOpenLogin}>Sign in</span>
        </div>
      </footer>
    </div>
  );
}

