import { getAllStudents, findStudentByNameOrRole } from './studentAuthService';

const CHAT_STORAGE_KEY = 'campus_chat_threads';

export const INITIAL_THREADS = [
  {
    id: 'thread-laf-sneha-harshit',
    participants: ['stu-harshit', 'stu-sneha'],
    participantDetails: {
      'stu-harshit': {
        id: 'stu-harshit',
        name: 'Harshit',
        department: 'B.Tech CSE (3rd Year)',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block C (Room 304)',
        phone: '+91 98765 43210'
      },
      'stu-sneha': {
        id: 'stu-sneha',
        name: 'Sneha Sharma',
        department: 'B.Tech ECE (2nd Year)',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block A (Room 108)',
        phone: '+91 98123 45678'
      }
    },
    itemContext: {
      id: 'laf-001',
      title: 'Blue Insulated Water Bottle (Milton 1000ml)',
      price: 'Reward: ₹150',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      location: 'Academic Block Lawn (Bench 4)',
      type: 'Lost & Found Notice',
      lafType: 'Lost',
      status: 'Found Reported - Handover Pending',
      ownerId: 'stu-harshit',
      ownerName: 'Harshit',
      finderId: 'stu-sneha',
      finderName: 'Sneha Sharma'
    },
    unreadCount: 0,
    lastUpdated: Date.now() - 3600000,
    messages: [
      {
        id: 'msg-s1',
        senderId: 'stu-sneha',
        senderName: 'Sneha Sharma',
        senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        text: 'Hi Harshit! I saw your Lost & Found post about the Milton bottle. Was it near Academic Lawn bench 4?',
        time: 'Yesterday, 3:15 PM',
        timestamp: Date.now() - 7200000
      },
      {
        id: 'msg-s2',
        senderId: 'stu-harshit',
        senderName: 'Harshit',
        senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        text: 'Hey Sneha! Yes, exactly there. Did you see it?',
        time: 'Yesterday, 3:20 PM',
        timestamp: Date.now() - 7100000
      },
      {
        id: 'msg-s3',
        senderId: 'stu-sneha',
        senderName: 'Sneha Sharma',
        senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        text: 'Yes! I safely submitted it to the lawn security guard at Gate 2 counter so it wouldn\'t get misplaced. You can show your ID card and collect it anytime!',
        time: 'Yesterday, 3:24 PM',
        timestamp: Date.now() - 7000000
      },
      {
        id: 'msg-s4',
        senderId: 'stu-harshit',
        senderName: 'Harshit',
        senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        text: 'Thank you so much Sneha! Really saved my day. Treat from canteen on me!',
        time: 'Yesterday, 3:30 PM',
        timestamp: Date.now() - 6900000
      }
    ]
  },
  {
    id: 'thread-mkt-aayush-harshit',
    participants: ['stu-harshit', 'stu-aayush'],
    participantDetails: {
      'stu-harshit': {
        id: 'stu-harshit',
        name: 'Harshit',
        department: 'B.Tech CSE (3rd Year)',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block C (Room 304)',
        phone: '+91 98765 43210'
      },
      'stu-aayush': {
        id: 'stu-aayush',
        name: 'Aayush Singh',
        department: 'B.Tech CSE (3rd Year)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block C (Room 214)',
        phone: '+91 98234 56789'
      }
    },
    itemContext: {
      id: 'lst-001',
      title: 'MacBook Air M1 (8GB/256GB)',
      price: '₹25,000',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
      location: 'Hostel Block C (Room 214)',
      type: 'Marketplace Listing'
    },
    unreadCount: 1,
    lastUpdated: Date.now() - 1800000,
    messages: [
      {
        id: 'msg-a1',
        senderId: 'stu-aayush',
        senderName: 'Aayush Singh',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        text: 'Hey Harshit! Saw you inquired about the MacBook Air M1.',
        time: 'Today, 10:15 AM',
        timestamp: Date.now() - 3600000
      },
      {
        id: 'msg-a2',
        senderId: 'stu-harshit',
        senderName: 'Harshit',
        senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        text: 'Yes Aayush, does it come with the original Apple 30W adapter and box?',
        time: 'Today, 10:20 AM',
        timestamp: Date.now() - 3300000
      },
      {
        id: 'msg-a3',
        senderId: 'stu-aayush',
        senderName: 'Aayush Singh',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        text: 'Yes, original box, charger, bill, and a complimentary keyboard cover. You can inspect it tonight in Room 214.',
        time: 'Today, 10:25 AM',
        timestamp: Date.now() - 3000000
      }
    ]
  },
  {
    id: 'thread-mkt-rohan-harshit',
    participants: ['stu-harshit', 'stu-rohan'],
    participantDetails: {
      'stu-harshit': {
        id: 'stu-harshit',
        name: 'Harshit',
        department: 'B.Tech CSE (3rd Year)',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block C (Room 304)',
        phone: '+91 98765 43210'
      },
      'stu-rohan': {
        id: 'stu-rohan',
        name: 'Rohan Patel',
        department: 'B.Tech Mechanical (4th Year)',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        hostel: 'Hostel Block B (Room 102)',
        phone: '+91 97345 67890'
      }
    },
    itemContext: {
      id: 'lst-003',
      title: 'Office Chair (Used)',
      price: '₹1,500',
      image: 'https://images.unsplash.com/photo-1580481077195-c3a821a5060f?w=800&auto=format&fit=crop&q=80',
      location: 'Hostel Block B',
      type: 'Marketplace Listing'
    },
    unreadCount: 0,
    lastUpdated: Date.now() - 86400000,
    messages: [
      {
        id: 'msg-r1',
        senderId: 'stu-harshit',
        senderName: 'Harshit',
        senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        text: 'Hi Rohan Bhaiya, is the hydraulic height adjust on the chair smooth?',
        time: '2 days ago',
        timestamp: Date.now() - 172800000
      },
      {
        id: 'msg-r2',
        senderId: 'stu-rohan',
        senderName: 'Rohan Patel',
        senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        text: 'Yes Harshit! Absolutely smooth and the mesh back gives great lumbar support for late night studying. Can bring it over to Block C if you like.',
        time: '2 days ago',
        timestamp: Date.now() - 172000000
      }
    ]
  }
];

export function getChatThreads() {
  const stored = localStorage.getItem(CHAT_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(INITIAL_THREADS));
    return INITIAL_THREADS;
  }
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(INITIAL_THREADS));
      return INITIAL_THREADS;
    }
    return parsed;
  } catch (_) {
    return INITIAL_THREADS;
  }
}

export function saveChatThreads(threads) {
  localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(threads));
  window.dispatchEvent(new CustomEvent('campus_chat_updated'));
}

/**
 * Get threads involving the given student
 */
export function getThreadsForStudent(studentId) {
  const all = getChatThreads();
  if (!studentId) return all;
  const filtered = all.filter(t => t.participants && t.participants.includes(studentId));
  // If no threads specific to this student, still return all threads so they can converse with anyone
  return filtered.length > 0 ? filtered : all;
}

/**
 * Return the counterparty student details for a thread
 */
export function getPeerDetails(thread, currentStudentId) {
  if (!thread || !thread.participantDetails) {
    return {
      id: 'peer',
      name: 'Campus Student',
      department: 'Campus Peer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      hostel: 'Campus Dorm'
    };
  }

  const peerId = (thread.participants || []).find(id => id !== currentStudentId);
  if (peerId && thread.participantDetails[peerId]) {
    return thread.participantDetails[peerId];
  }

  // Fallback to first available participant
  const firstKey = Object.keys(thread.participantDetails)[0];
  return thread.participantDetails[firstKey] || {
    id: 'peer',
    name: thread.sellerName || 'Campus Peer',
    department: thread.sellerRole || 'Campus Student',
    avatar: thread.sellerAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    hostel: thread.location || 'Campus'
  };
}

/**
 * Open an existing thread or create a new direct conversation between 2 students
 */
export function openOrCreateDirectChat({ fromStudent, toStudent, itemContext, initialText }) {
  const threads = getChatThreads();

  // If toStudent is not provided, try to find one by name from itemContext
  let peer = toStudent;
  if (!peer && itemContext?.seller_name) {
    peer = findStudentByNameOrRole(itemContext.seller_name);
  }
  if (!peer && itemContext?.contact) {
    peer = findStudentByNameOrRole(itemContext.contact);
  }
  if (!peer) {
    const allStudents = getAllStudents();
    peer = allStudents.find(s => s.id !== fromStudent.id) || allStudents[0];
  }

  // Check if thread between fromStudent and peer for this item exists
  const existingThread = threads.find(t => 
    t.participants &&
    t.participants.includes(fromStudent.id) &&
    t.participants.includes(peer.id) &&
    t.itemContext?.title === itemContext?.title
  );

  if (existingThread) {
    return { threads, activeThreadId: existingThread.id, isNew: false };
  }

  const newThread = {
    id: `thread-${Date.now()}`,
    participants: [fromStudent.id, peer.id],
    participantDetails: {
      [fromStudent.id]: {
        id: fromStudent.id,
        name: fromStudent.name,
        department: fromStudent.department || 'B.Tech Student',
        avatar: fromStudent.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        hostel: fromStudent.hostel || 'Hostel Campus',
        phone: fromStudent.phone || ''
      },
      [peer.id]: {
        id: peer.id,
        name: peer.name,
        department: peer.department || 'Campus Student',
        avatar: peer.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        hostel: peer.hostel || 'Hostel Campus',
        phone: peer.phone || ''
      }
    },
    itemContext: {
      id: itemContext?.id || `item-${Date.now()}`,
      title: itemContext?.title || 'Campus Item Inquiry',
      price: itemContext?.price ? (typeof itemContext.price === 'number' ? `₹${itemContext.price.toLocaleString('en-IN')}` : String(itemContext.price)) : 'Inquire',
      image: itemContext?.image_url || itemContext?.seller_avatar || 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80',
      location: itemContext?.location || 'Campus Premises',
      type: itemContext?.listing_type || itemContext?.type || 'Inquiry'
    },
    unreadCount: 0,
    lastUpdated: Date.now(),
    messages: [
      {
        id: `msg-${Date.now()}`,
        senderId: fromStudent.id,
        senderName: fromStudent.name,
        senderAvatar: fromStudent.avatar,
        text: initialText || `Hi ${peer.name}! I saw your post for "${itemContext?.title || 'this item'}". Is it still available to meet on campus?`,
        time: 'Just now',
        timestamp: Date.now()
      }
    ]
  };

  const updated = [newThread, ...threads];
  saveChatThreads(updated);
  return { threads: updated, activeThreadId: newThread.id, isNew: true };
}

/**
 * Send a message from a student in a thread
 */
export function sendPeerChatMessage({ threadId, senderStudent, text, onAutoReply }) {
  const threads = getChatThreads();
  const threadIndex = threads.findIndex(t => t.id === threadId);
  if (threadIndex === -1) return threads;

  const currentThread = threads[threadIndex];
  const newMsg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    senderId: senderStudent.id,
    senderName: senderStudent.name,
    senderAvatar: senderStudent.avatar,
    text: text.trim(),
    time: 'Just now',
    timestamp: Date.now()
  };

  currentThread.messages.push(newMsg);
  currentThread.lastUpdated = Date.now();
  currentThread.unreadCount = 0;

  // Move thread to top
  threads.splice(threadIndex, 1);
  threads.unshift(currentThread);
  saveChatThreads(threads);

  // If callback for smart simulated reply from peer is registered:
  if (onAutoReply) {
    const peerDetails = getPeerDetails(currentThread, senderStudent.id);
    setTimeout(() => {
      const peerResponses = [
        `Hey ${senderStudent.name}! Yes, absolutely. When are you free to meet near ${currentThread.itemContext?.location || 'the Academic Lawn'}?`,
        `Sure thing! I have lectures until 4:30 PM, then I'll be in ${peerDetails.hostel || 'Hostel'}. Can we catch up then?`,
        `Hi ${senderStudent.name}! Yes, it is in pristine condition exactly as described. You can verify it in person before anything.`,
        `Great connecting with you! Ping me when you reach the spot and I'll walk down.`
      ];
      const randomResponse = peerResponses[Math.floor(Math.random() * peerResponses.length)];

      const peerMsg = {
        id: `peer-${Date.now()}`,
        senderId: peerDetails.id,
        senderName: peerDetails.name,
        senderAvatar: peerDetails.avatar,
        text: randomResponse,
        time: 'Just now',
        timestamp: Date.now()
      };

      const freshThreads = getChatThreads();
      const freshIndex = freshThreads.findIndex(t => t.id === threadId);
      if (freshIndex !== -1) {
        freshThreads[freshIndex].messages.push(peerMsg);
        freshThreads[freshIndex].lastUpdated = Date.now();
        saveChatThreads(freshThreads);
        onAutoReply(freshThreads, threadId, peerMsg, peerDetails);
      }
    }, 1600);
  }

  return threads;
}

// Backward compatible helper for existing callers
export function openOrCreateThread(item, currentUser) {
  const peer = findStudentByNameOrRole(item.seller_name || item.contact);
  return openOrCreateDirectChat({
    fromStudent: currentUser,
    toStudent: peer,
    itemContext: item
  });
}

export function sendChatMessage(threadId, text, currentUser, onReplyReceived) {
  return sendPeerChatMessage({
    threadId,
    senderStudent: currentUser,
    text,
    onAutoReply: (fresh, tid, peerMsg) => {
      if (onReplyReceived) onReplyReceived(fresh, tid, peerMsg);
    }
  });
}

/**
 * Send a "Found This Item" notification message directly into the chat with the owner
 */
export function sendFoundReportChatMessage({ fromStudent, toStudent, item, meetingProof, contactInfo }) {
  const threads = getChatThreads();

  // Find recipient if not fully provided
  let peer = toStudent;
  if (!peer || !peer.id) {
    if (item.creator_id) {
      peer = getAllStudents().find(s => s.id === item.creator_id);
    }
    if (!peer && item.creator_name) {
      peer = findStudentByNameOrRole(item.creator_name);
    }
    if (!peer && item.contact) {
      peer = findStudentByNameOrRole(item.contact);
    }
    if (!peer) {
      peer = {
        id: item.creator_id || 'stu-harshit',
        name: item.contact ? item.contact.split('(')[0].trim() : 'Item Owner',
        department: 'Campus Student',
        avatar: item.creator_avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        hostel: item.location || 'Campus Hostel'
      };
    }
  }

  const sender = fromStudent && fromStudent.id ? fromStudent : {
    id: fromStudent?.id || `stu-finder-${Date.now()}`,
    name: fromStudent?.name || 'Campus Student',
    avatar: fromStudent?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    department: fromStudent?.department || 'Campus Peer'
  };

  const messageText = item.type === 'Lost'
    ? `🤝 [FOUND ITEM NOTICE]: Hi ${peer.name}! I found your lost item "${item.title}".\n\n📍 Handover Meeting Details: ${meetingProof.trim()}\n📞 My Contact: ${contactInfo.trim() || sender.phone || 'Campus Connect'}\n\nPlease reach out so we can coordinate the handover. Once you collect your item, please click the "Confirm Item Found" button above!`
    : `🙋 [CLAIM NOTICE]: Hi ${peer.name}! Regarding your found post "${item.title}".\n\n🔍 Verification details: ${meetingProof.trim()}\n📞 My Contact: ${contactInfo.trim() || sender.phone || 'Campus Connect'}`;

  // Check if thread for this item already exists
  const existingIndex = threads.findIndex(t => 
    t.itemContext?.id === item.id ||
    (t.participants && t.participants.includes(sender.id) && t.participants.includes(peer.id) && t.itemContext?.title === item.title)
  );

  let targetThreadId;

  if (existingIndex !== -1) {
    const existingThread = threads[existingIndex];
    if (!existingThread.participants.includes(sender.id)) existingThread.participants.push(sender.id);
    if (!existingThread.participants.includes(peer.id)) existingThread.participants.push(peer.id);
    existingThread.participantDetails = {
      ...(existingThread.participantDetails || {}),
      [sender.id]: {
        id: sender.id,
        name: sender.name,
        department: sender.department || 'B.Tech Student',
        avatar: sender.avatar,
        hostel: sender.hostel || 'Hostel Campus',
        phone: sender.phone || contactInfo
      },
      [peer.id]: {
        id: peer.id,
        name: peer.name,
        department: peer.department || 'Campus Student',
        avatar: peer.avatar,
        hostel: peer.hostel || 'Campus Hostel',
        phone: peer.phone || ''
      }
    };
    existingThread.itemContext = {
      ...existingThread.itemContext,
      id: item.id,
      title: item.title,
      price: item.reward || 'Lost & Found Notice',
      image: item.image_url || item.image || existingThread.itemContext?.image,
      location: item.location,
      type: 'Lost & Found Notice',
      lafType: item.type,
      status: 'Found Reported - Handover Pending',
      ownerId: peer.id,
      ownerName: peer.name,
      finderId: sender.id,
      finderName: sender.name
    };

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: sender.id,
      senderName: sender.name,
      senderAvatar: sender.avatar,
      text: messageText,
      time: 'Just now',
      timestamp: Date.now()
    };
    existingThread.messages.push(newMsg);
    existingThread.lastUpdated = Date.now();
    targetThreadId = existingThread.id;

    threads.splice(existingIndex, 1);
    threads.unshift(existingThread);
  } else {
    const newThread = {
      id: `thread-laf-${Date.now()}`,
      participants: [sender.id, peer.id],
      participantDetails: {
        [sender.id]: {
          id: sender.id,
          name: sender.name,
          department: sender.department || 'B.Tech Student',
          avatar: sender.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          hostel: sender.hostel || 'Hostel Campus',
          phone: sender.phone || contactInfo
        },
        [peer.id]: {
          id: peer.id,
          name: peer.name,
          department: peer.department || 'Campus Student',
          avatar: peer.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          hostel: peer.hostel || 'Campus Hostel',
          phone: peer.phone || ''
        }
      },
      itemContext: {
        id: item.id,
        title: item.title,
        price: item.reward || 'Lost & Found Notice',
        image: item.image_url || item.image || 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
        location: item.location,
        type: 'Lost & Found Notice',
        lafType: item.type,
        status: 'Found Reported - Handover Pending',
        ownerId: peer.id,
        ownerName: peer.name,
        finderId: sender.id,
        finderName: sender.name
      },
      unreadCount: 1,
      lastUpdated: Date.now(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderId: sender.id,
          senderName: sender.name,
          senderAvatar: sender.avatar,
          text: messageText,
          time: 'Just now',
          timestamp: Date.now()
        }
      ]
    };
    threads.unshift(newThread);
    targetThreadId = newThread.id;
  }

  saveChatThreads(threads);
  return { threads, activeThreadId: targetThreadId };
}

/**
 * Confirm that a lost item was handed over & received by its owner.
 * Updates the chat thread status and adds an official confirmation message.
 */
export function confirmItemFoundInChat(itemId, ownerStudent) {
  const threads = getChatThreads();
  let changed = false;

  const updatedThreads = threads.map(t => {
    if (t.itemContext?.id === itemId || (t.itemContext?.title && t.itemContext.title.includes(itemId))) {
      changed = true;
      const confirmMsg = {
        id: `sys-confirm-${Date.now()}`,
        senderId: ownerStudent?.id || 'owner',
        senderName: ownerStudent?.name || 'Item Owner',
        senderAvatar: ownerStudent?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        text: `🎉 [STATUS CONFIRMED: FOUND]: I have safely received my item! A huge thank you to the finder. The item status has now been officially marked as "FOUND & RECOVERED" across Campus Connect!`,
        time: 'Just now',
        timestamp: Date.now()
      };

      return {
        ...t,
        itemContext: {
          ...t.itemContext,
          status: 'Found',
          confirmedAt: new Date().toISOString()
        },
        lastUpdated: Date.now(),
        messages: [...t.messages, confirmMsg]
      };
    }
    return t;
  });

  if (changed) {
    saveChatThreads(updatedThreads);
  }
  return updatedThreads;
}
