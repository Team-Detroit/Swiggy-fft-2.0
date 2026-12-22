import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CAMPUSES } from '../data/campusMapData';
import { INITIAL_COMMUNITIES } from '../data/communitiesData';
import { INITIAL_EVENTS } from '../data/eventsData';
import { OFFERS } from '../data/foodCatalogData';
import { INITIAL_NOTIFICATIONS } from '../data/notificationsData';
import { INITIAL_POSTS } from '../data/socialFeedData';
import { CURRENT_USER_DEFAULT, STUDENTS } from '../data/studentsData';
import { storageService } from '../services/storageService';
import { communityService } from '../services/communityService';
import { eventService } from '../services/eventService';
import { offerService } from '../services/offerService';
import { testSupabaseConnection } from '../services/supabaseConnectionService';
import { useAuth } from './AuthContext';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { isAuthenticated, profile: authProfile, updateProfileInDb } = useAuth();
  const [selectedCampus, setSelectedCampus] = useState(() =>
    storageService.load('campus', CAMPUSES[0])
  );
  const [currentUser, setCurrentUser] = useState(() =>
    storageService.load('user', CURRENT_USER_DEFAULT)
  );
  const [connectedIds, setConnectedIds] = useState(() =>
    storageService.load('connections', ['stu-1', 'stu-2', 'stu-3', 'stu-11'])
  );
  const [communities, setCommunities] = useState(() =>
    storageService.load('communities', INITIAL_COMMUNITIES)
  );
  const [posts, setPosts] = useState(() => storageService.load('posts', INITIAL_POSTS));
  const [events, setEvents] = useState(() => storageService.load('events', INITIAL_EVENTS));
  const [cart, setCart] = useState(() => storageService.load('cart', []));
  const [appliedCoupon, setAppliedCoupon] = useState(() =>
    storageService.load('coupon', null)
  );
  const [groupOrder, setGroupOrder] = useState(() =>
    storageService.load('group_order', null)
  );
  const [savedCombos, setSavedCombos] = useState(() =>
    storageService.load('saved_combos', [
      {
        id: 'sc-1',
        foodId: 'f-1',
        name: 'Wood-Fired Peri-Peri Paneer Pizza',
        summary: 'Molten Cheese Pull, Pickled Jalapenos, Hot Honey Chilli Oil',
        price: 364,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
      },
    ])
  );
  const [orders, setOrders] = useState(() =>
    storageService.load('orders', [
      {
        id: 'CRV-2048',
        date: '2 days ago',
        type: 'Group Order · Pizza Lovers',
        total: 624,
        coupon: 'PIZZA20',
        items: [{ name: 'Wood-Fired Peri-Peri Paneer Pizza', qty: 2, unitPrice: 249 }],
      },
    ])
  );
  const [notifications, setNotifications] = useState(() =>
    storageService.load('notifications', INITIAL_NOTIFICATIONS)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [offers, setOffers] = useState(OFFERS);
  const [supabaseStatus, setSupabaseStatus] = useState({ status: 'checking', connected: false });

  useEffect(() => {
    if (isAuthenticated && authProfile) {
      setCurrentUser((prev) => ({
        ...prev,
        id: authProfile.id || prev.id,
        name: authProfile.full_name || prev.name,
        handle: authProfile.username ? `@${authProfile.username}` : prev.handle,
        avatar: authProfile.avatar_url || prev.avatar,
        college: authProfile.campus || prev.college,
        hostel: authProfile.hostel || prev.hostel,
        bio: authProfile.bio || prev.bio,
        favoriteCuisines:
          Array.isArray(authProfile.favorite_cuisines) && authProfile.favorite_cuisines.length > 0
            ? authProfile.favorite_cuisines
            : prev.favoriteCuisines,
      }));
    }
  }, [isAuthenticated, authProfile]);

  useEffect(() => {
    let active = true;
    async function hydrateFromSupabase() {
      const conn = await testSupabaseConnection();
      if (!active) return;
      setSupabaseStatus(conn);

      if (conn.connected && conn.tableExists) {
        const [commRes, evtRes, offRes] = await Promise.all([
          communityService.fetchCommunities(),
          eventService.fetchCelebrations(),
          offerService.fetchActiveOffers(),
        ]);
        if (!active) return;
        if (commRes.source === 'supabase' && commRes.data.length > 0) {
          setCommunities((prev) => (prev.length === INITIAL_COMMUNITIES.length ? commRes.data : prev));
        }
        if (evtRes.source === 'supabase' && evtRes.data.length > 0) {
          setEvents((prev) => (prev.length === INITIAL_EVENTS.length ? evtRes.data : prev));
        }
        if (offRes.source === 'supabase' && offRes.data.length > 0) {
          setOffers(offRes.data);
        }
      }
    }
    hydrateFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  // Persist to localStorage
  useEffect(() => storageService.save('campus', selectedCampus), [selectedCampus]);
  useEffect(() => storageService.save('user', currentUser), [currentUser]);
  useEffect(() => storageService.save('connections', connectedIds), [connectedIds]);
  useEffect(() => storageService.save('communities', communities), [communities]);
  useEffect(() => storageService.save('posts', posts), [posts]);
  useEffect(() => storageService.save('events', events), [events]);
  useEffect(() => storageService.save('cart', cart), [cart]);
  useEffect(() => storageService.save('coupon', appliedCoupon), [appliedCoupon]);
  useEffect(() => storageService.save('group_order', groupOrder), [groupOrder]);
  useEffect(() => storageService.save('saved_combos', savedCombos), [savedCombos]);
  useEffect(() => storageService.save('orders', orders), [orders]);
  useEffect(() => storageService.save('notifications', notifications), [notifications]);

  const pushNotification = ({ type = 'community', title, description, link = '/' }) => {
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, type, title, description, time: 'Just now', read: false, link },
      ...prev,
    ]);
  };

  // Connections
  const toggleConnectStudent = (studentId) => {
    const target = STUDENTS.find((s) => s.id === studentId);
    setConnectedIds((prev) => {
      const exists = prev.includes(studentId);
      showToast(
        exists
          ? `Disconnected from ${target?.name || 'student'}`
          : `Connected with ${target?.name || 'student'}!`
      );
      return exists ? prev.filter((id) => id !== studentId) : [...prev, studentId];
    });
  };

  // Communities
  const toggleJoinCommunity = (communityId) => {
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== communityId) return c;
        const next = !c.isJoined;
        showToast(next ? `Joined ${c.name}!` : `Left ${c.name}`);
        if (next) {
          pushNotification({
            type: 'community',
            title: `Welcome to ${c.name}`,
            description: 'Check out Discussions & Weekly Challenges.',
            link: `/app/communities/${c.id}`,
          });
        }
        return {
          ...c,
          isJoined: next,
          memberCount: next ? c.memberCount + 1 : Math.max(1, c.memberCount - 1),
        };
      })
    );
  };

  const createCommunity = (data) => {
    const newComm = {
      id: `comm-${Date.now()}`,
      name: data.name.trim(),
      icon: data.icon || '🍽️',
      category: data.category,
      description: data.description.trim(),
      coverImage:
        data.coverImage.trim() ||
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
      memberCount: 1,
      activityLevel: 'New',
      trending: true,
      isJoined: true,
      visibility: data.visibility || 'Public',
      campusLocation: data.campusLocation || 'Central Campus Cafeteria',
      interests: (data.interests || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      rules: (data.rules || 'Be kind and share honest food reviews.')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      weeklyChallenge: 'First 10 Member Food Recommendations!',
      leaderboard: [{ name: currentUser.name, points: 50, badge: 'Founder' }],
      discussions: {
        'General Chat': [
          {
            id: `m-${Date.now()}`,
            author: currentUser.name,
            text: `Welcome to ${data.name.trim()}! Drop your favourite campus dish below.`,
            time: 'Just now',
          },
        ],
        'Food Recommendations': [],
        'Deals and Offers': [],
        Meetups: [],
        'Food Reviews': [],
      },
      recommendations: [],
    };
    setCommunities((prev) => [newComm, ...prev]);
    showToast(`Community "${newComm.name}" created!`);
    pushNotification({
      type: 'community',
      title: `Created ${newComm.name}`,
      description: 'Your new campus food community is live.',
      link: `/app/communities/${newComm.id}`,
    });
    return newComm;
  };

  const addDiscussionMessage = (communityId, room, text) => {
    if (!text.trim()) return;
    setCommunities((prev) =>
      prev.map((c) => {
        if (c.id !== communityId) return c;
        const existingRoom = c.discussions[room] || [];
        return {
          ...c,
          discussions: {
            ...c.discussions,
            [room]: [
              ...existingRoom,
              { id: `msg-${Date.now()}`, author: currentUser.name, text: text.trim(), time: 'Just now' },
            ],
          },
        };
      })
    );
  };

  const addCommunityRecommendation = (communityId, { dish, spot, price }) => {
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId
          ? {
              ...c,
              recommendations: [
                { id: `rec-${Date.now()}`, dish, spot, price: Number(price) || 150, votes: 1 },
                ...c.recommendations,
              ],
            }
          : c
      )
    );
    showToast('Food recommendation added!');
  };

  // Feed Posts
  const createPost = ({ caption, image, foodTags, communityId, location }) => {
    const comm = communities.find((c) => c.id === communityId);
    const newPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorBadge: comm?.name || 'Campus Foodie',
      communityId: comm?.id || 'pizza-lovers',
      communityName: comm?.name || 'Pizza Lovers',
      location: location || 'Central Campus Cafeteria',
      image:
        image.trim() ||
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
      caption: caption.trim(),
      foodTags: (foodTags || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      likes: 1,
      isLiked: true,
      isSaved: false,
      timestamp: 'Just now',
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    showToast('Post shared to your campus feed!');
    return newPost;
  };

  const toggleLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? Math.max(0, p.likes - 1) : p.likes + 1 }
          : p
      )
    );
  };

  const toggleSavePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const next = !p.isSaved;
        showToast(next ? 'Post saved to your profile' : 'Removed from saved posts');
        return { ...p, isSaved: next };
      })
    );
  };

  const addPostComment = (postId, text) => {
    if (!text.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author: currentUser.name, text: text.trim(), time: 'Just now' },
              ],
            }
          : p
      )
    );
  };

  // Events
  const createEvent = (data) => {
    const newEvt = {
      id: `evt-${Date.now()}`,
      title: data.title.trim(),
      eventType: data.eventType,
      description: data.description.trim(),
      date: data.date,
      time: data.time || '7:30 PM',
      location: data.location,
      coords: data.coords || [28.5452, 77.1925],
      organizer: currentUser.name,
      coverImage:
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
      guestCount: Number(data.guestCount) || 10,
      budgetPerPerson: Number(data.budgetPerPerson) || 200,
      visibility: data.visibility || 'Public',
      rsvpStatus: 'going',
      foodPreferences: (data.foodPreferences || 'Pizza, Snacks')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      invitedCommunities: data.invitedCommunities || [],
      discussions: [],
    };
    setEvents((prev) => [newEvt, ...prev]);
    showToast(`Event "${newEvt.title}" created!`);
    pushNotification({
      type: 'invite',
      title: `Event Live: ${newEvt.title}`,
      description: `${newEvt.location} · ${newEvt.date}`,
      link: '/app/events',
    });
    return newEvt;
  };

  const updateRsvp = (eventId, status) => {
    setEvents((prev) =>
      prev.map((e) => {
        if (e.id !== eventId) return e;
        const delta = status === 'going' && e.rsvpStatus !== 'going' ? 1 : status !== 'going' && e.rsvpStatus === 'going' ? -1 : 0;
        return { ...e, rsvpStatus: status, guestCount: Math.max(1, e.guestCount + delta) };
      })
    );
    showToast(status === 'going' ? 'RSVP confirmed: Going!' : status === 'declined' ? 'Invitation declined' : 'RSVP updated');
  };

  const addEventDiscussion = (eventId, text) => {
    if (!text.trim()) return;
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? {
              ...e,
              discussions: [
                ...e.discussions,
                { id: `ed-${Date.now()}`, author: currentUser.name, text: text.trim(), time: 'Just now' },
              ],
            }
          : e
      )
    );
  };

  // Cart & Offers
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal === 0) return 0;
    const offer = OFFERS.find((o) => o.code === appliedCoupon);
    if (!offer || cartSubtotal < offer.minOrder) return 0;
    if (offer.discountType === 'flat') return Math.min(offer.value, cartSubtotal);
    const pct = Math.round((cartSubtotal * offer.value) / 100);
    return Math.min(offer.maxDiscount ? Math.min(pct, offer.maxDiscount) : pct, cartSubtotal);
  }, [appliedCoupon, cartSubtotal]);

  const cartTotal = Math.max(0, cartSubtotal - couponDiscount);

  const addToCart = ({ foodItem, unitPrice, summary = 'Standard', qty = 1 }) => {
    const key = `${foodItem.id}::${summary}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + qty } : c));
      }
      return [
        ...prev,
        {
          key,
          foodId: foodItem.id,
          name: foodItem.name,
          image: foodItem.image,
          diet: foodItem.diet,
          unitPrice: unitPrice ?? foodItem.price,
          summary,
          qty,
        },
      ];
    });
    showToast(`Added ${foodItem.name} to cart`);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeFromCart = (key) => setCart((prev) => prev.filter((c) => c.key !== key));

  const applyCoupon = (code) => {
    const normalized = (code || '').trim().toUpperCase();
    const offer = OFFERS.find((o) => o.code === normalized);
    if (!offer) {
      showToast('Invalid demo coupon code.', 'error');
      return false;
    }
    if (cartSubtotal < offer.minOrder) {
      showToast(`Add ₹${offer.minOrder - cartSubtotal} more to use ${offer.code}.`, 'error');
      return false;
    }
    setAppliedCoupon(offer.code);
    showToast(`Coupon ${offer.code} applied!`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  const startGroupOrder = (label, participants = []) => {
    setGroupOrder({
      id: `grp-${Date.now()}`,
      label,
      participants: participants.length > 0 ? participants : [currentUser.name, 'Aarav Mehta', 'Tara D’Souza'],
    });
    showToast(`Group order started: ${label}`);
    pushNotification({
      type: 'group',
      title: `Group Order Active: ${label}`,
      description: 'Use code GROUP25 on ₹699+ group carts!',
      link: '/app/food',
    });
  };

  const placeDemoOrder = (explicitRef = null) => {
    if (cart.length === 0) return null;
    const newOrder = {
      id: explicitRef || `CRV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: 'Just now',
      type: groupOrder ? `Group Order · ${groupOrder.label}` : 'Solo Order',
      subtotal: cartSubtotal,
      discount: couponDiscount,
      total: cartTotal,
      coupon: appliedCoupon,
      items: cart.map((c) => ({ name: c.name, qty: c.qty, unitPrice: c.unitPrice, summary: c.summary })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedCoupon(null);
    setGroupOrder(null);
    showToast(`Order ${newOrder.id} created!`);
    return newOrder;
  };

  const saveCombo = (combo) => {
    setSavedCombos((prev) => [{ id: `sc-${Date.now()}`, ...combo }, ...prev]);
    showToast('Saved combo to your profile!');
  };

  // Notifications
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateUserProfile = async (updates) => {
    setCurrentUser((prev) => ({ ...prev, ...updates }));
    if (isAuthenticated) {
      try {
        await updateProfileInDb({
          full_name: updates.name || currentUser.name,
          bio: updates.bio ?? currentUser.bio,
          campus: updates.college || currentUser.college,
          hostel: updates.hostel ?? currentUser.hostel,
          favorite_cuisines: updates.favoriteCuisines ?? currentUser.favoriteCuisines,
          avatar_url: updates.avatar_url,
        });
      } catch (err) {
        console.warn('[Profile] Supabase update failed:', err.message);
      }
    }
    showToast('Profile updated!');
  };

  const value = {
    selectedCampus,
    setSelectedCampus,
    currentUser,
    updateUserProfile,
    students: STUDENTS,
    connectedIds,
    toggleConnectStudent,
    communities,
    toggleJoinCommunity,
    createCommunity,
    addDiscussionMessage,
    addCommunityRecommendation,
    posts,
    createPost,
    toggleLikePost,
    toggleSavePost,
    addPostComment,
    events,
    createEvent,
    updateRsvp,
    addEventDiscussion,
    cart,
    cartCount,
    cartSubtotal,
    couponDiscount,
    cartTotal,
    appliedCoupon,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateCartQty,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    groupOrder,
    startGroupOrder,
    placeDemoOrder,
    savedCombos,
    saveCombo,
    orders,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    globalSearch,
    setGlobalSearch,
    offers,
    supabaseStatus,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
