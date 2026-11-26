import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  MessageSquare, 
  ShieldCheck, 
  MapPin, 
  CheckCheck, 
  Sparkles, 
  Clock,
  ArrowRightLeft,
  UserCheck,
  Bot,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  getChatThreads, 
  getThreadsForStudent, 
  getPeerDetails, 
  sendPeerChatMessage,
  confirmItemFoundInChat
} from '../data/chatService';
import { updateLostAndFoundStatus } from '../lib/api';

export default function ChatModal({ 
  isOpen, 
  onClose, 
  currentUser, 
  initialThreadId, 
  onShowToast,
  onStudentSwitched 
}) {
  const [threads, setThreads] = useState([]);
  const [activeThreadId, setActiveThreadId] = useState(initialThreadId || null);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(true);
  const messagesEndRef = useRef(null);

  // Load threads
  const loadThreads = () => {
    const all = getChatThreads();
    setThreads(all);
    if (initialThreadId) {
      setActiveThreadId(initialThreadId);
    } else if (all.length > 0 && !activeThreadId) {
      setActiveThreadId(all[0].id);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadThreads();
    }
  }, [isOpen, initialThreadId, currentUser?.id]);

  // Real-time synchronization via custom event and storage event
  useEffect(() => {
    const handleUpdate = () => {
      const fresh = getChatThreads();
      setThreads(fresh);
    };

    window.addEventListener('campus_chat_updated', handleUpdate);
    window.addEventListener('campus_laf_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('campus_chat_updated', handleUpdate);
      window.removeEventListener('campus_laf_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Scroll to bottom on thread change or new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [threads, activeThreadId, isTyping, isOpen]);

  if (!isOpen) return null;

  // Filter threads for current user (or show all if user has none yet)
  const userThreads = threads.filter(t => {
    if (!currentUser?.id) return true;
    const hasParticipant = t.participants && t.participants.includes(currentUser.id);
    const hasDetails = t.participantDetails && Boolean(t.participantDetails[currentUser.id]);
    const isOwner = t.itemContext?.ownerId === currentUser.id || (t.itemContext?.ownerName && currentUser.name && t.itemContext.ownerName.toLowerCase().trim() === currentUser.name.toLowerCase().trim());
    const isFinder = t.itemContext?.finderId === currentUser.id || (t.itemContext?.finderName && currentUser.name && t.itemContext.finderName.toLowerCase().trim() === currentUser.name.toLowerCase().trim());
    return hasParticipant || hasDetails || isOwner || isFinder;
  });
  const displayThreads = userThreads.length > 0 ? userThreads : threads;
  const activeThread = displayThreads.find(t => t.id === activeThreadId) || displayThreads[0] || threads[0];

  const peer = activeThread ? getPeerDetails(activeThread, currentUser?.id) : null;

  const isItemOwner = Boolean(
    currentUser && activeThread && (
      activeThread.itemContext?.ownerId === currentUser.id ||
      (activeThread.itemContext?.ownerName && currentUser.name && activeThread.itemContext.ownerName.toLowerCase().includes(currentUser.name.toLowerCase())) ||
      (activeThread.itemContext?.lafType === 'Lost' && activeThread.itemContext?.finderId && activeThread.itemContext.finderId !== currentUser.id)
    )
  );

  const isItemFinder = Boolean(
    currentUser && activeThread && (
      activeThread.itemContext?.finderId === currentUser.id ||
      (activeThread.itemContext?.finderName && currentUser.name && activeThread.itemContext.finderName.toLowerCase().includes(currentUser.name.toLowerCase()))
    )
  );

  const handleSend = (textToSend) => {
    const msg = (textToSend || inputText).trim();
    if (!msg || !activeThread) return;

    setInputText('');
    if (autoReplyEnabled) {
      setIsTyping(true);
    }

    const updated = sendPeerChatMessage({
      threadId: activeThread.id,
      senderStudent: currentUser,
      text: msg,
      onAutoReply: autoReplyEnabled ? (freshThreads, tid, peerMsg, peerStudent) => {
        setThreads(freshThreads);
        setIsTyping(false);
        if (onShowToast) {
          onShowToast(`💬 New message from ${peerStudent.name}: "${peerMsg.text.slice(0, 36)}..."`);
        }
      } : null
    });

    setThreads(updated);
  };

  const handleConfirmFound = async (thread) => {
    const itemId = thread.itemContext?.id;
    if (!itemId) return;

    // 1. Update in Lost & Found database/localStorage
    await updateLostAndFoundStatus(itemId, 'Found');

    // 2. Update in Chat threads (sets itemContext.status = 'Found' and appends official confirmation message)
    const fresh = confirmItemFoundInChat(itemId, currentUser);
    setThreads(fresh);

    try {
      confetti({ particleCount: 75, spread: 80 });
    } catch (_) {}

    if (onShowToast) {
      onShowToast(`🎉 Awesome! "${thread.itemContext?.title}" has been confirmed as Found in both Lost & Found and Chat!`);
    }
  };

  const quickPrompts = [
    "Is this still available to meet on campus?",
    "Can we meet near the Academic Lawn or Library?",
    "I'm in hostel right now, when can I collect it?"
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-card" 
        style={{ 
          maxWidth: 880, 
          height: '84vh', 
          maxHeight: 740, 
          display: 'flex', 
          flexDirection: 'column', 
          padding: 0, 
          overflow: 'hidden' 
        }} 
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div style={{
          padding: '12px 20px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#ffffff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              backgroundColor: '#eff6ff',
              color: '#1a68ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <MessageSquare size={19} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Campus Peer Messenger
                </h3>
                <span style={{
                  fontSize: '0.675rem',
                  backgroundColor: '#ecfdf5',
                  color: '#059669',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <ShieldCheck size={11} /> Real-Time Peer Chat
                </span>
              </div>
              <div style={{ fontSize: '0.725rem', color: '#64748b', marginTop: 1 }}>
                Logged in as <strong style={{ color: '#1a68ff' }}>{currentUser?.name}</strong> ({currentUser?.department})
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Auto-reply simulation toggle */}
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.725rem',
              color: '#64748b',
              cursor: 'pointer',
              backgroundColor: '#f8fafc',
              padding: '4px 10px',
              borderRadius: 20,
              border: '1px solid #e2e8f0'
            }}>
              <input
                type="checkbox"
                checked={autoReplyEnabled}
                onChange={e => setAutoReplyEnabled(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <Bot size={13} color="#1a68ff" /> Smart Peer Reply
            </label>

            <button className="modal-close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Body: Left Threads List + Right Chat Window */}
        <div className="chat-modal-content-split" style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          {/* Left Threads Bar */}
          <div className="chat-threads-sidebar" style={{
            width: 290,
            borderRight: '1px solid #e2e8f0',
            overflowY: 'auto',
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              padding: '12px 16px',
              fontSize: '0.725rem',
              fontWeight: 800,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span>Student Inquiries ({displayThreads.length})</span>
            </div>

            {displayThreads.map(t => {
              const isActive = t.id === activeThread?.id;
              const threadPeer = getPeerDetails(t, currentUser?.id);
              const lastMsg = t.messages[t.messages.length - 1];

              return (
                <div
                  key={t.id}
                  onClick={() => setActiveThreadId(t.id)}
                  style={{
                    padding: '12px 14px',
                    borderBottom: '1px solid #f1f5f9',
                    backgroundColor: isActive ? '#ffffff' : 'transparent',
                    borderLeft: isActive ? '3px solid #1a68ff' : '3px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    gap: 10,
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={e => {
                    if (!isActive) e.currentTarget.style.backgroundColor = '#f1f5f9';
                  }}
                  onMouseLeave={e => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <img
                      src={threadPeer.avatar}
                      alt={threadPeer.name}
                      style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      border: '2px solid #ffffff'
                    }} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                        {threadPeer.name}
                      </span>
                      <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>
                        {lastMsg ? lastMsg.time : ''}
                      </span>
                    </div>

                    <div style={{
                      fontSize: '0.725rem',
                      color: '#1a68ff',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginTop: 1
                    }}>
                      {t.itemContext?.title || t.itemTitle || 'Campus Item'}
                    </div>

                    <div style={{
                      fontSize: '0.75rem',
                      color: '#64748b',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginTop: 2
                    }}>
                      {lastMsg ? (
                        <span>
                          {lastMsg.senderId === currentUser?.id ? 'You: ' : ''}
                          {lastMsg.text}
                        </span>
                      ) : 'No messages'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Active Chat Box */}
          {activeThread && peer ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', minHeight: 0 }}>
              {/* Active Conversation Banner */}
              <div style={{
                padding: '12px 18px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#ffffff'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ position: 'relative' }}>
                    <img
                      src={peer.avatar}
                      alt={peer.name}
                      style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      backgroundColor: '#10b981',
                      border: '2px solid #ffffff'
                    }} />
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a' }}>
                        {peer.name}
                      </span>
                      <span style={{
                        fontSize: '0.675rem',
                        color: '#64748b',
                        backgroundColor: '#f1f5f9',
                        padding: '1px 6px',
                        borderRadius: 6
                      }}>
                        {peer.department || 'Student'}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.725rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <MapPin size={11} color="#1a68ff" /> {peer.hostel || activeThread.itemContext?.location || 'Campus'}
                    </div>
                  </div>
                </div>

                {/* Right controls: Item Pill */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    padding: '4px 10px',
                    borderRadius: 8
                  }}>
                    <img
                      src={activeThread.itemContext?.image || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80'}
                      alt={activeThread.itemContext?.title}
                      style={{ width: 30, height: 30, borderRadius: 6, objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f172a', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {activeThread.itemContext?.title || 'Campus Item'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.725rem', fontWeight: 800, color: '#1a68ff' }}>
                          {activeThread.itemContext?.price || 'Inquire'}
                        </span>
                        {activeThread.itemContext?.status === 'Found' ? (
                          <span style={{ fontSize: '0.65rem', backgroundColor: '#ecfdf5', color: '#059669', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>
                            {activeThread.itemContext?.lafType === 'Found' ? '✅ Received by Owner' : '✅ Received'}
                          </span>
                        ) : activeThread.itemContext?.status === 'Found Reported - Handover Pending' ? (
                          <span style={{ fontSize: '0.65rem', backgroundColor: '#fef3c7', color: '#b45309', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>
                            🤝 Handover Pending
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lost & Found Confirmation Banner for Item Owner / Finder */}
              {activeThread.itemContext?.type === 'Lost & Found Notice' && (
                <>
                  {activeThread.itemContext?.status !== 'Found' ? (
                    isItemOwner ? (
                      <div style={{
                        backgroundColor: '#eff6ff',
                        borderBottom: '1px solid #bfdbfe',
                        padding: '12px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Sparkles size={18} color="#1a68ff" />
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#1e3a8a' }}>
                              Item Found Report Received
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#3b82f6' }}>
                              A peer reported finding your missing "{activeThread.itemContext.title}". Once you collect it, confirm below to mark it as Found for both of you.
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleConfirmFound(activeThread)}
                          style={{
                            backgroundColor: '#10b981',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: 8,
                            padding: '8px 16px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            whiteSpace: 'nowrap',
                            boxShadow: '0 2px 6px rgba(16, 185, 129, 0.25)'
                          }}
                        >
                          <CheckCircle2 size={15} />
                          <span>Confirm Item Found &amp; Received</span>
                        </button>
                      </div>
                    ) : isItemFinder ? (
                      <div style={{
                        backgroundColor: '#fffbeb',
                        borderBottom: '1px solid #fef3c7',
                        padding: '10px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        color: '#92400e',
                        fontSize: '0.775rem'
                      }}>
                        <Clock size={16} color="#d97706" />
                        <div>
                          <strong>Handover in Progress:</strong> You reported finding this item. Once the owner collects it from you, they will click their confirmation button to mark the status as Found.
                        </div>
                      </div>
                    ) : null
                  ) : (
                    <div style={{
                      backgroundColor: '#ecfdf5',
                      borderBottom: '1px solid #a7f3d0',
                      padding: '9px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#065f46',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}>
                      <CheckCircle2 size={16} color="#059669" />
                      <span>
                        {activeThread.itemContext?.lafType === 'Found'
                          ? 'Status: Officially Received by Owner & Handed Over!'
                          : 'Status: Officially Received by Owner (Recovered)!'}
                      </span>
                    </div>
                  )}
                </>
              )}

              {/* Messages Body */}
              <div style={{
                flex: 1,
                padding: '18px 20px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                backgroundColor: '#fafbfc'
              }}>
                {activeThread.messages.map(m => {
                  const isMine = m.senderId === currentUser?.id || m.sender === currentUser?.name;

                  return (
                    <div
                      key={m.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: isMine ? 'flex-end' : 'flex-start'
                      }}
                    >
                      {!isMine && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                          <img
                            src={m.senderAvatar || peer.avatar}
                            alt={m.senderName}
                            style={{ width: 18, height: 18, borderRadius: '50%', objectFit: 'cover' }}
                          />
                          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#475569' }}>
                            {m.senderName}
                          </span>
                        </div>
                      )}

                      <div style={{
                        maxWidth: '75%',
                        padding: '10px 14px',
                        borderRadius: isMine ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                        backgroundColor: isMine ? '#1a68ff' : '#ffffff',
                        color: isMine ? '#ffffff' : '#0f172a',
                        fontSize: '0.875rem',
                        lineHeight: 1.45,
                        boxShadow: '0 2px 5px rgba(0,0,0,0.04)',
                        border: isMine ? 'none' : '1px solid #e2e8f0'
                      }}>
                        {m.text}
                      </div>

                      <span style={{ fontSize: '0.675rem', color: '#94a3b8', marginTop: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
                        {m.time || 'Just now'} {isMine && <CheckCheck size={12} color="#10b981" />}
                      </span>
                    </div>
                  );
                })}

                {isTyping && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#1a68ff', animation: 'pulse 1s infinite' }} />
                    {peer.name} is typing a reply...
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts */}
              <div style={{ padding: '6px 14px', display: 'flex', gap: 6, overflowX: 'auto', borderTop: '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
                {quickPrompts.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(q)}
                    style={{
                      background: 'none',
                      border: '1px solid #e2e8f0',
                      borderRadius: 16,
                      padding: '4px 10px',
                      fontSize: '0.725rem',
                      color: '#475569',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer'
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                style={{
                  padding: '12px 16px',
                  borderTop: '1px solid #e2e8f0',
                  display: 'flex',
                  gap: 8,
                  backgroundColor: '#ffffff'
                }}
              >
                <input
                  type="text"
                  className="form-input"
                  placeholder={`Reply as ${currentUser?.name} to ${peer.name}...`}
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  style={{ fontSize: '0.875rem' }}
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: 'auto', padding: '0 18px' }}
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
              Select a conversation to start chatting
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
