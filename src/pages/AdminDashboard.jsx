import React, { useState, useEffect } from 'react';
import { db } from '../data/databaseService';
import {
  Crown,
  Lock,
  LogOut,
  BedDouble,
  CalendarCheck,
  Utensils,
  PartyPopper,
  Image as ImageIcon,
  Mail,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  Eye,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(db.auth.isLoggedIn());
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('goldenin2026');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('overview'); // overview, rooms, bookings, menu, reservations, banquet, gallery, contact
  const [dbTick, setDbTick] = useState(0); // to force re-render when DB changes

  // Listen to DB updates
  useEffect(() => {
    const handleDbUpdate = () => setDbTick((t) => t + 1);
    window.addEventListener('hgi_db_updated', handleDbUpdate);
    return () => window.removeEventListener('hgi_db_updated', handleDbUpdate);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const success = db.auth.login(username, password);
    if (success) {
      setIsLoggedIn(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Hint: admin / goldenin2026');
    }
  };

  const handleLogout = () => {
    db.auth.logout();
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#0a0b0d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          paddingTop: '6rem',
        }}
      >
        <div
          className="card-luxury"
          style={{
            maxWidth: '450px',
            width: '100%',
            padding: '2.5rem',
            backgroundColor: '#13151b',
            border: '1px solid var(--accent-gold-border)',
            borderRadius: '24px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.95)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                backgroundColor: 'rgba(229, 142, 53, 0.2)',
                border: '1px solid var(--accent-gold-border)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold)',
                marginBottom: '1rem',
              }}
            >
              <Lock size={26} />
            </div>

            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.3rem' }}>Hotel Golden In</h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', letterSpacing: '0.15em', fontWeight: 700 }}>
              ADMIN DASHBOARD PORTAL
            </div>
          </div>

          {authError && (
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#f87171',
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                fontSize: '0.85rem',
                marginBottom: '1.5rem',
                textAlign: 'center',
              }}
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem' }}>
                ADMIN USERNAME
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  backgroundColor: '#0a0b0d',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem' }}>
                PASSWORD
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem',
                  backgroundColor: '#0a0b0d',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '0.95rem',
                fontSize: '0.88rem',
                marginTop: '0.5rem',
              }}
            >
              <span>ACCESS ADMIN DASHBOARD</span>
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Default Credentials: Username <strong style={{ color: 'var(--accent-gold)' }}>admin</strong> | Password <strong style={{ color: 'var(--accent-gold)' }}>goldenin2026</strong>
          </div>
        </div>
      </div>
    );
  }

  // Fetch Database Collections
  const roomsList = db.rooms.getAll();
  const bookingsList = db.bookings.getAll();
  const menuList = db.menu.getAll();
  const reservationsList = db.reservations.getAll();
  const banquetList = db.banquet.getAll();
  const galleryList = db.gallery.getAll();
  const contactList = db.contact.getAll();

  // Statistics Calculation
  const totalRoomsCount = roomsList.length;
  const availableRoomsCount = roomsList.filter((r) => r.availabilityStatus?.includes('Available')).length;
  const pendingBookingsCount = bookingsList.filter((b) => b.status === 'Pending').length;
  const confirmedBookingsCount = bookingsList.filter((b) => b.status === 'Confirmed').length;
  const totalReservationsCount = reservationsList.length;
  const pendingBanquetCount = banquetList.filter((b) => b.status === 'Pending').length;

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '5.5rem' }}>
      {/* Admin Top Navigation Subbar */}
      <div
        style={{
          backgroundColor: '#12141c',
          borderBottom: '1px solid var(--accent-gold-border)',
          padding: '0.85rem 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Crown size={22} color="var(--accent-gold)" />
            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', letterSpacing: '0.08em' }}>
              ADMIN CONTROL CENTER
            </span>
            <span
              style={{
                fontSize: '0.7rem',
                backgroundColor: 'rgba(229, 142, 53, 0.15)',
                color: 'var(--accent-gold)',
                padding: '0.2rem 0.6rem',
                borderRadius: '12px',
                fontWeight: 700,
              }}
            >
              LIVE DATABASE PERSISTED
            </span>
          </div>

          <button
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-secondary)',
              padding: '0.45rem 1rem',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
            }}
          >
            <LogOut size={16} /> LOGOUT
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '2.5rem 1.5rem 6rem 1.5rem' }}>
        {/* Admin Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
            marginBottom: '2.5rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          {[
            { id: 'overview', name: '📊 OVERVIEW', count: null },
            { id: 'rooms', name: '🏨 ROOMS', count: totalRoomsCount },
            { id: 'bookings', name: '📑 ROOM BOOKINGS', count: pendingBookingsCount },
            { id: 'menu', name: '🍽️ RESTAURANT MENU', count: menuList.length },
            { id: 'reservations', name: '🪑 TABLE RESERVATIONS', count: reservationsList.length },
            { id: 'banquet', name: '🎉 BANQUET ENQUIRIES', count: pendingBanquetCount },
            { id: 'gallery', name: '🖼️ GALLERY', count: galleryList.length },
            { id: 'contact', name: '✉️ CONTACT MSGS', count: contactList.filter((m) => !m.read).length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.04)',
                color: activeTab === tab.id ? '#000' : 'var(--text-secondary)',
                border: activeTab === tab.id ? 'none' : '1px solid var(--border-medium)',
                padding: '0.6rem 1.3rem',
                borderRadius: '30px',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <span>{tab.name}</span>
              {tab.count !== null && (
                <span
                  style={{
                    backgroundColor: activeTab === tab.id ? '#000' : 'var(--accent-gold)',
                    color: activeTab === tab.id ? '#fff' : '#000',
                    fontSize: '0.7rem',
                    padding: '0.1rem 0.45rem',
                    borderRadius: '10px',
                    fontWeight: 800,
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW STATISTICS */}
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem' }}>Dashboard Overview & Analytics</h2>

            {/* 6 Key Stat Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem',
              }}
            >
              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  TOTAL ROOMS
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#fff' }}>
                  {totalRoomsCount}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginTop: '0.4rem' }}>Managed Inventory</div>
              </div>

              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  AVAILABLE ROOMS
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#10b981' }}>
                  {availableRoomsCount}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>Ready for Check-In</div>
              </div>

              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  HOTEL BOOKINGS
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#fff' }}>
                  {bookingsList.length}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginTop: '0.4rem' }}>
                  {pendingBookingsCount} Pending Confirmation
                </div>
              </div>

              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  TABLE RESERVATIONS
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  {totalReservationsCount}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>Multi Cuisine Dining</div>
              </div>

              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  BANQUET ENQUIRIES
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#fff' }}>
                  {banquetList.length}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginTop: '0.4rem' }}>
                  {pendingBanquetCount} Pending Follow-up
                </div>
              </div>

              <div className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  MENU ITEMS
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', fontWeight: 700, color: '#fff' }}>
                  {menuList.length}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>Active Dishes</div>
              </div>
            </div>

            {/* Quick Actions List */}
            <div className="card-luxury" style={{ padding: '2rem', backgroundColor: '#13151b' }}>
              <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1rem' }}>Recent Activity & System Health</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                System operational at <strong>Anjanpir chowk, Lalganj Road, Hajipur, Vaishali</strong>. All bookings, table reservations, and enquiries are dynamically persisted in client storage and backend-ready.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: ROOMS MANAGEMENT */}
        {activeTab === 'rooms' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>Hotel Rooms Management</h2>
              <button
                onClick={() => {
                  const newName = prompt('Enter New Room Name:');
                  if (newName) {
                    const price = prompt('Enter Price Per Night ($):', '250');
                    db.rooms.add({
                      name: newName,
                      category: 'Suite',
                      tag: 'NEWLY ADDED',
                      shortDescription: 'Luxury suite featuring plush bedding and city view.',
                      fullDescription: 'Newly added luxury room.',
                      pricePerNight: parseInt(price || '250', 10),
                      currency: '$',
                      capacity: '2 Adults',
                      bedType: '1 King Bed',
                      sizeSqFt: 500,
                      availabilityStatus: 'Available Today',
                      mainImage: '/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png',
                      amenities: [{ name: 'High-Speed Wi-Fi', icon: 'Wifi' }],
                    });
                  }
                }}
                className="btn-primary"
                style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}
              >
                <Plus size={16} /> ADD NEW ROOM
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {roomsList.map((room) => (
                <div key={room.id} className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                  <div className="img-container" style={{ height: '180px', marginBottom: '1rem' }}>
                    <img src={room.mainImage} alt={room.name} />
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.3rem' }}>{room.name}</h3>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
                    {room.currency}{room.pricePerNight} <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>/ night</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    Status: <strong style={{ color: '#10b981' }}>{room.availabilityStatus}</strong>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => {
                        const newPrice = prompt('Update Price Per Night ($):', room.pricePerNight);
                        if (newPrice) db.rooms.update(room.id, { pricePerNight: parseInt(newPrice, 10) });
                      }}
                      className="btn-secondary"
                      style={{ flex: 1, padding: '0.5rem', fontSize: '0.75rem', justifyContent: 'center' }}
                    >
                      <Edit3 size={14} /> EDIT PRICE
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Delete ${room.name}?`)) db.rooms.delete(room.id);
                      }}
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        color: '#ef4444',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '20px',
                        padding: '0.5rem 1rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: HOTEL ROOM BOOKINGS */}
        {activeTab === 'bookings' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem' }}>Hotel Room Reservations ({bookingsList.length})</h2>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#13151b', borderRadius: '16px', overflow: 'hidden' }}>
                <thead>
                  <tr style={{ backgroundColor: '#0a0b0d', color: 'var(--accent-gold)', fontSize: '0.8rem', textTransform: 'uppercase', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>REF ID</th>
                    <th style={{ padding: '1rem' }}>GUEST</th>
                    <th style={{ padding: '1rem' }}>ROOM</th>
                    <th style={{ padding: '1rem' }}>DATES & NIGHTS</th>
                    <th style={{ padding: '1rem' }}>TOTAL</th>
                    <th style={{ padding: '1rem' }}>STATUS</th>
                    <th style={{ padding: '1rem' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {bookingsList.map((bk) => (
                    <tr key={bk.id} style={{ borderTop: '1px solid var(--border-subtle)', fontSize: '0.88rem' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{bk.id}</td>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ fontWeight: 600, color: '#fff' }}>{bk.guestName}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{bk.phone}</div>
                      </td>
                      <td style={{ padding: '1rem', color: '#fff' }}>{bk.roomName}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                        {bk.checkIn} to {bk.checkOut} ({bk.nights} night/s)
                      </td>
                      <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--accent-gold)' }}>${bk.totalAmount}</td>
                      <td style={{ padding: '1rem' }}>
                        <span
                          style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            backgroundColor:
                              bk.status === 'Confirmed'
                                ? 'rgba(16, 185, 129, 0.15)'
                                : bk.status === 'Cancelled'
                                ? 'rgba(239, 68, 68, 0.15)'
                                : 'rgba(229, 142, 53, 0.15)',
                            color:
                              bk.status === 'Confirmed'
                                ? '#10b981'
                                : bk.status === 'Cancelled'
                                ? '#ef4444'
                                : 'var(--accent-gold)',
                          }}
                        >
                          {bk.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <select
                          value={bk.status}
                          onChange={(e) => db.bookings.updateStatus(bk.id, e.target.value)}
                          style={{
                            backgroundColor: '#0a0b0d',
                            color: '#fff',
                            border: '1px solid var(--border-medium)',
                            padding: '0.35rem 0.6rem',
                            borderRadius: '8px',
                            fontSize: '0.78rem',
                            outline: 'none',
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirm</option>
                          <option value="Completed">Complete</option>
                          <option value="Cancelled">Cancel</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: RESTAURANT MENU MANAGEMENT */}
        {activeTab === 'menu' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>Multi Cuisine Menu Items</h2>
              <button
                onClick={() => {
                  const name = prompt('Enter Dish Name:');
                  if (name) {
                    const price = prompt('Enter Price (₹):', '250');
                    db.menu.add({
                      name,
                      category: 'Starters',
                      price: parseInt(price || '250', 10),
                      currency: '₹',
                      isVeg: true,
                      isRecommended: false,
                      description: 'Delicious dish prepared with fresh ingredients.',
                      image: '/assets/unnamed.jpg',
                    });
                  }
                }}
                className="btn-primary"
                style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}
              >
                <Plus size={16} /> ADD DISH
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {menuList.map((item) => (
                <div key={item.id} className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.25rem' }}>
                  <div className="img-container" style={{ height: '160px', marginBottom: '1rem' }}>
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent-gold)', fontWeight: 700 }}>{item.category}</div>
                  <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.3rem' }}>{item.name}</h4>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '1rem' }}>
                    {item.currency}{item.price}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => {
                        const newPrice = prompt('Enter New Price (₹):', item.price);
                        if (newPrice) db.menu.update(item.id, { price: parseInt(newPrice, 10) });
                      }}
                      className="btn-secondary"
                      style={{ flex: 1, padding: '0.45rem', fontSize: '0.75rem', justifyContent: 'center' }}
                    >
                      EDIT PRICE
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete ${item.name}?`)) db.menu.delete(item.id);
                      }}
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        color: '#ef4444',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '20px',
                        padding: '0.45rem 0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TABLE RESERVATIONS */}
        {activeTab === 'reservations' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem' }}>Table Reservations ({reservationsList.length})</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#13151b', borderRadius: '16px', overflow: 'hidden' }}>
                <thead>
                  <tr style={{ backgroundColor: '#0a0b0d', color: 'var(--accent-gold)', fontSize: '0.8rem', textTransform: 'uppercase', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>RES ID</th>
                    <th style={{ padding: '1rem' }}>GUEST NAME</th>
                    <th style={{ padding: '1rem' }}>PHONE</th>
                    <th style={{ padding: '1rem' }}>DATE & TIME</th>
                    <th style={{ padding: '1rem' }}>GUESTS</th>
                    <th style={{ padding: '1rem' }}>STATUS</th>
                    <th style={{ padding: '1rem' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {reservationsList.map((res) => (
                    <tr key={res.id} style={{ borderTop: '1px solid var(--border-subtle)', fontSize: '0.88rem' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{res.id}</td>
                      <td style={{ padding: '1rem', color: '#fff', fontWeight: 600 }}>{res.guestName}</td>
                      <td style={{ padding: '1rem', color: 'var(--accent-gold)' }}>{res.phone}</td>
                      <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{res.date} at {res.time}</td>
                      <td style={{ padding: '1rem', color: '#fff' }}>{res.guests} Person(s)</td>
                      <td style={{ padding: '1rem' }}>
                        <span
                          style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '15px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            backgroundColor: res.status === 'Confirmed' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(229, 142, 53, 0.15)',
                            color: res.status === 'Confirmed' ? '#10b981' : 'var(--accent-gold)',
                          }}
                        >
                          {res.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <select
                          value={res.status}
                          onChange={(e) => db.reservations.updateStatus(res.id, e.target.value)}
                          style={{
                            backgroundColor: '#0a0b0d',
                            color: '#fff',
                            border: '1px solid var(--border-medium)',
                            padding: '0.35rem 0.6rem',
                            borderRadius: '8px',
                            fontSize: '0.78rem',
                            outline: 'none',
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirm</option>
                          <option value="Completed">Complete</option>
                          <option value="Cancelled">Cancel</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: BANQUET ENQUIRIES */}
        {activeTab === 'banquet' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem' }}>Banquet Event Enquiries ({banquetList.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {banquetList.map((enq) => (
                <div key={enq.id} className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-gold)' }}>{enq.id}</span>
                    <span style={{ fontSize: '0.75rem', color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.12)', padding: '0.2rem 0.6rem', borderRadius: '10px' }}>
                      {enq.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.2rem' }}>{enq.eventType}</h3>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
                    Organizer: <strong style={{ color: '#fff' }}>{enq.organizerName}</strong> ({enq.phone})
                  </div>

                  <div style={{ fontSize: '0.82rem', color: '#d1d5db', marginBottom: '1rem', lineHeight: 1.6 }}>
                    📅 Date: {enq.eventDate} | 👥 Guests: {enq.guestCount} | 🏛️ Venue: {enq.hallPreference}
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => db.banquet.updateStatus(enq.id, 'Confirmed')}
                      className="btn-primary"
                      style={{ flex: 1, padding: '0.5rem', fontSize: '0.75rem', justifyContent: 'center' }}
                    >
                      CONFIRM ENQUIRY
                    </button>
                    <button
                      onClick={() => db.banquet.delete(enq.id)}
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        color: '#ef4444',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '20px',
                        padding: '0.5rem 0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: GALLERY */}
        {activeTab === 'gallery' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>Gallery Image Management</h2>
              <button
                onClick={() => {
                  const url = prompt('Enter Image URL or path (e.g. /assets/unnamed.jpg):', '/assets/unnamed.jpg');
                  if (url) {
                    const title = prompt('Enter Image Caption/Title:', 'Luxury Dining');
                    db.gallery.add({ src: url, title: title || 'Hotel Golden In Image', category: 'EXTERIOR', subtitle: 'Hajipur Vaishali' });
                  }
                }}
                className="btn-primary"
                style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}
              >
                <Plus size={16} /> ADD GALLERY IMAGE
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {galleryList.map((img) => (
                <div key={img.id} className="card-luxury" style={{ backgroundColor: '#13151b', padding: '1rem' }}>
                  <div className="img-container" style={{ height: '180px', marginBottom: '0.75rem' }}>
                    <img src={img.src} alt={img.title} />
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', marginBottom: '0.8rem' }}>{img.title}</div>
                  <button
                    onClick={() => db.gallery.delete(img.id)}
                    className="btn-secondary"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.5rem', fontSize: '0.75rem', color: '#ef4444' }}
                  >
                    <Trash2 size={14} /> DELETE IMAGE
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: CONTACT MESSAGES */}
        {activeTab === 'contact' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem' }}>Contact Enquiries ({contactList.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactList.map((msg) => (
                <div
                  key={msg.id}
                  className="card-luxury"
                  style={{
                    backgroundColor: msg.read ? '#13151b' : 'rgba(229, 142, 53, 0.08)',
                    border: msg.read ? '1px solid var(--border-subtle)' : '1px solid var(--accent-gold-border)',
                    padding: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem' }}>{msg.name}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{new Date(msg.createdAt).toLocaleString()}</span>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', marginBottom: '0.8rem' }}>
                    📞 {msg.phone} | ✉️ {msg.email} | Subject: {msg.subject}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: '#d1d5db', lineHeight: 1.6, marginBottom: '1rem' }}>
                    "{msg.message}"
                  </p>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {!msg.read && (
                      <button
                        onClick={() => db.contact.markRead(msg.id)}
                        className="btn-outline-gold"
                        style={{ padding: '0.4rem 0.9rem', fontSize: '0.75rem' }}
                      >
                        MARK AS READ
                      </button>
                    )}
                    <button
                      onClick={() => db.contact.delete(msg.id)}
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        color: '#ef4444',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: '15px',
                        padding: '0.4rem 0.9rem',
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                      }}
                    >
                      DELETE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
