/* 
  ==========================================================================
  HOTEL GOLDEN IN — CENTRAL DATABASE & PERSISTENCE LAYER
  Address: Anjanpir chowk , Lalganj Road , Hajipur , Vaishali | Phone: +91 9122736111
  ==========================================================================
*/

import { ROOMS_DATA } from './roomsData';
import { MENU_ITEMS } from './menuData';

const DB_KEYS = {
  ROOMS: 'hgi_db_rooms_v1',
  BOOKINGS: 'hgi_db_bookings_v1',
  MENU: 'hgi_db_menu_v1',
  RESERVATIONS: 'hgi_db_reservations_v1',
  BANQUET: 'hgi_db_banquet_v1',
  GALLERY: 'hgi_db_gallery_v1',
  CONTACT: 'hgi_db_contact_v1',
  AUTH: 'hgi_db_auth_v1',
};

// Initial Mock Bookings Data
const INITIAL_BOOKINGS = [
  {
    id: 'BK-109283',
    guestName: 'Rajesh Sharma',
    email: 'rajesh.sharma@example.com',
    phone: '+91 9876543210',
    roomId: 'deluxe-golden-suite',
    roomName: 'Deluxe Golden Suite',
    checkIn: '2026-09-10',
    checkOut: '2026-09-12',
    nights: 2,
    numberOfRooms: 1,
    adults: 2,
    children: 0,
    totalAmount: 627,
    status: 'Confirmed', // Pending, Confirmed, Cancelled, Completed
    specialRequests: 'High floor city view room requested.',
    createdAt: '2026-09-08T10:30:00.000Z',
  },
  {
    id: 'BK-109284',
    guestName: 'Priya Verma',
    email: 'priya.v@example.com',
    phone: '+91 9122736111',
    roomId: 'executive-king-room',
    roomName: 'Executive King Room',
    checkIn: '2026-09-15',
    checkOut: '2026-09-16',
    nights: 1,
    numberOfRooms: 1,
    adults: 1,
    children: 0,
    totalAmount: 246,
    status: 'Pending',
    specialRequests: 'Quiet room for work.',
    createdAt: '2026-09-08T14:15:00.000Z',
  },
];

// Initial Mock Table Reservations Data
const INITIAL_RESERVATIONS = [
  {
    id: 'RES-849201',
    guestName: 'Anil Kumar',
    email: 'anil.k@example.com',
    phone: '+91 9988776655',
    date: '2026-09-09',
    time: '8:00 PM',
    guests: '4',
    seatingArea: 'Private Family Section',
    status: 'Confirmed', // Pending, Confirmed, Cancelled, Completed
    specialRequest: 'Anniversary cake setup request.',
    createdAt: '2026-09-08T11:00:00.000Z',
  },
  {
    id: 'RES-849202',
    guestName: 'Sunita Devi',
    email: 'sunita@example.com',
    phone: '+91 9122736111',
    date: '2026-09-10',
    time: '1:30 PM',
    guests: '2',
    seatingArea: 'Main Dining Room',
    status: 'Pending',
    specialRequest: 'Vegetarian window table preference.',
    createdAt: '2026-09-08T15:20:00.000Z',
  },
];

// Initial Mock Banquet Enquiries
const INITIAL_BANQUET = [
  {
    id: 'BNQ-402910',
    organizerName: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    phone: '+91 9835012345',
    eventType: 'Wedding Reception',
    eventDate: '2026-11-20',
    guestCount: '350',
    hallPreference: 'Grand Golden Ballroom',
    status: 'Pending', // Pending, Confirmed, Cancelled, Completed
    requirements: 'Stage decor, DJ audio setup, full multi-cuisine buffet dinner.',
    createdAt: '2026-09-08T09:45:00.000Z',
  },
];

// Initial Mock Gallery Data
const INITIAL_GALLERY = [
  { id: 'g1', src: '/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png', title: 'Grand Exterior & Entrance', category: 'EXTERIOR', subtitle: 'Hotel Frontage & Illumination' },
  { id: 'g2', src: '/assets/unnamed.jpg', title: 'Fine Dining Restaurant', category: 'RESTAURANT', subtitle: 'Gourmet Cuisine & Intimate Tables' },
  { id: 'g3', src: '/assets/unnamed (1).jpg', title: 'Luxury Restaurant Atmosphere', category: 'RESTAURANT', subtitle: 'Premium Hospitality & Ambiance' },
  { id: 'g4', src: '/assets/unnamed1.jpg', title: 'Cocktail & Lounge Bar', category: 'LOUNGE', subtitle: 'Signature Beverages & Relaxation' },
];

// Initial Mock Contact Messages
const INITIAL_CONTACT = [
  {
    id: 'CNT-101',
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    phone: '+91 9811223344',
    subject: 'General Inquiry',
    message: 'Hello, do you have valet parking for large banquet events at Hajipur?',
    read: false,
    createdAt: '2026-09-08T12:00:00.000Z',
  },
];

// Helper to initialize localStorage
function getItem(key, defaultData) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultData;
  } catch (e) {
    return defaultData;
  }
}

function setItem(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('hgi_db_updated'));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
}

export const db = {
  // ROOMS
  rooms: {
    getAll: () => getItem(DB_KEYS.ROOMS, ROOMS_DATA),
    getById: (id) => getItem(DB_KEYS.ROOMS, ROOMS_DATA).find((r) => r.id === id),
    add: (newRoom) => {
      const rooms = getItem(DB_KEYS.ROOMS, ROOMS_DATA);
      const roomWithId = { ...newRoom, id: 'room-' + Date.now() };
      const updated = [roomWithId, ...rooms];
      setItem(DB_KEYS.ROOMS, updated);
      return roomWithId;
    },
    update: (id, updatedFields) => {
      const rooms = getItem(DB_KEYS.ROOMS, ROOMS_DATA);
      const updated = rooms.map((r) => (r.id === id ? { ...r, ...updatedFields } : r));
      setItem(DB_KEYS.ROOMS, updated);
      return updated;
    },
    delete: (id) => {
      const rooms = getItem(DB_KEYS.ROOMS, ROOMS_DATA);
      const updated = rooms.filter((r) => r.id !== id);
      setItem(DB_KEYS.ROOMS, updated);
      return updated;
    },
  },

  // BOOKINGS (HOTEL ROOMS)
  bookings: {
    getAll: () => getItem(DB_KEYS.BOOKINGS, INITIAL_BOOKINGS),
    add: (bookingData) => {
      const bookings = getItem(DB_KEYS.BOOKINGS, INITIAL_BOOKINGS);
      const newBooking = {
        id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
        status: 'Pending',
        createdAt: new Date().toISOString(),
        ...bookingData,
      };
      const updated = [newBooking, ...bookings];
      setItem(DB_KEYS.BOOKINGS, updated);
      return newBooking;
    },
    updateStatus: (id, status) => {
      const bookings = getItem(DB_KEYS.BOOKINGS, INITIAL_BOOKINGS);
      const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
      setItem(DB_KEYS.BOOKINGS, updated);
      return updated;
    },
    delete: (id) => {
      const bookings = getItem(DB_KEYS.BOOKINGS, INITIAL_BOOKINGS);
      const updated = bookings.filter((b) => b.id !== id);
      setItem(DB_KEYS.BOOKINGS, updated);
      return updated;
    },
  },

  // RESTAURANT MENU
  menu: {
    getAll: () => getItem(DB_KEYS.MENU, MENU_ITEMS),
    add: (newItem) => {
      const menu = getItem(DB_KEYS.MENU, MENU_ITEMS);
      const itemWithId = { ...newItem, id: 'm-' + Date.now() };
      const updated = [itemWithId, ...menu];
      setItem(DB_KEYS.MENU, updated);
      return itemWithId;
    },
    update: (id, updatedFields) => {
      const menu = getItem(DB_KEYS.MENU, MENU_ITEMS);
      const updated = menu.map((m) => (m.id === id ? { ...m, ...updatedFields } : m));
      setItem(DB_KEYS.MENU, updated);
      return updated;
    },
    delete: (id) => {
      const menu = getItem(DB_KEYS.MENU, MENU_ITEMS);
      const updated = menu.filter((m) => m.id !== id);
      setItem(DB_KEYS.MENU, updated);
      return updated;
    },
  },

  // TABLE RESERVATIONS
  reservations: {
    getAll: () => getItem(DB_KEYS.RESERVATIONS, INITIAL_RESERVATIONS),
    add: (resData) => {
      const reservations = getItem(DB_KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
      const newRes = {
        id: 'RES-' + Math.floor(100000 + Math.random() * 900000),
        status: 'Pending',
        createdAt: new Date().toISOString(),
        ...resData,
      };
      const updated = [newRes, ...reservations];
      setItem(DB_KEYS.RESERVATIONS, updated);
      return newRes;
    },
    updateStatus: (id, status) => {
      const reservations = getItem(DB_KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
      const updated = reservations.map((r) => (r.id === id ? { ...r, status } : r));
      setItem(DB_KEYS.RESERVATIONS, updated);
      return updated;
    },
    delete: (id) => {
      const reservations = getItem(DB_KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
      const updated = reservations.filter((r) => r.id !== id);
      setItem(DB_KEYS.RESERVATIONS, updated);
      return updated;
    },
  },

  // BANQUET ENQUIRIES
  banquet: {
    getAll: () => getItem(DB_KEYS.BANQUET, INITIAL_BANQUET),
    add: (enquiryData) => {
      const enquiries = getItem(DB_KEYS.BANQUET, INITIAL_BANQUET);
      const newEnquiry = {
        id: 'BNQ-' + Math.floor(100000 + Math.random() * 900000),
        status: 'Pending',
        createdAt: new Date().toISOString(),
        ...enquiryData,
      };
      const updated = [newEnquiry, ...enquiries];
      setItem(DB_KEYS.BANQUET, updated);
      return newEnquiry;
    },
    updateStatus: (id, status) => {
      const enquiries = getItem(DB_KEYS.BANQUET, INITIAL_BANQUET);
      const updated = enquiries.map((e) => (e.id === id ? { ...e, status } : e));
      setItem(DB_KEYS.BANQUET, updated);
      return updated;
    },
    delete: (id) => {
      const enquiries = getItem(DB_KEYS.BANQUET, INITIAL_BANQUET);
      const updated = enquiries.filter((e) => e.id !== id);
      setItem(DB_KEYS.BANQUET, updated);
      return updated;
    },
  },

  // GALLERY
  gallery: {
    getAll: () => getItem(DB_KEYS.GALLERY, INITIAL_GALLERY),
    add: (newImg) => {
      const gallery = getItem(DB_KEYS.GALLERY, INITIAL_GALLERY);
      const imgWithId = { ...newImg, id: 'g-' + Date.now() };
      const updated = [imgWithId, ...gallery];
      setItem(DB_KEYS.GALLERY, updated);
      return imgWithId;
    },
    delete: (id) => {
      const gallery = getItem(DB_KEYS.GALLERY, INITIAL_GALLERY);
      const updated = gallery.filter((g) => g.id !== id);
      setItem(DB_KEYS.GALLERY, updated);
      return updated;
    },
  },

  // CONTACT MESSAGES
  contact: {
    getAll: () => getItem(DB_KEYS.CONTACT, INITIAL_CONTACT),
    add: (msgData) => {
      const messages = getItem(DB_KEYS.CONTACT, INITIAL_CONTACT);
      const newMsg = {
        id: 'CNT-' + Math.floor(1000 + Math.random() * 9000),
        read: false,
        createdAt: new Date().toISOString(),
        ...msgData,
      };
      const updated = [newMsg, ...messages];
      setItem(DB_KEYS.CONTACT, updated);
      return newMsg;
    },
    markRead: (id) => {
      const messages = getItem(DB_KEYS.CONTACT, INITIAL_CONTACT);
      const updated = messages.map((m) => (m.id === id ? { ...m, read: true } : m));
      setItem(DB_KEYS.CONTACT, updated);
      return updated;
    },
    delete: (id) => {
      const messages = getItem(DB_KEYS.CONTACT, INITIAL_CONTACT);
      const updated = messages.filter((m) => m.id !== id);
      setItem(DB_KEYS.CONTACT, updated);
      return updated;
    },
  },

  // AUTH
  auth: {
    isLoggedIn: () => getItem(DB_KEYS.AUTH, false),
    login: (username, password) => {
      if (username === 'admin' && password === 'goldenin2026') {
        setItem(DB_KEYS.AUTH, true);
        return true;
      }
      return false;
    },
    logout: () => {
      setItem(DB_KEYS.AUTH, false);
    },
  },
};
