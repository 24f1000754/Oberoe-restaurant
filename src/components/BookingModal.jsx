import React, { useState } from 'react';
import { X, Calendar, Users, CheckCircle2, BedDouble, UtensilsCrossed, PartyPopper } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, initialType = 'room' }) {
  const [bookingType, setBookingType] = useState(initialType);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '2',
    notes: '',
  });

  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 4500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          backgroundColor: '#13151b',
          border: '1px solid var(--accent-gold-border)',
          borderRadius: '24px',
          padding: '2.5rem',
          boxShadow: '0 30px 60px rgba(0,0,0,0.95)',
        }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--accent-gold)' }}>
              HOTEL GOLDEN IN RESERVATIONS
            </span>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginTop: '0.2rem' }}>
              {bookingType === 'room' && 'Book Your Stay'}
              {bookingType === 'table' && 'Reserve a Dining Table'}
              {bookingType === 'event' && 'Banquet & Event Booking'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Booking Type Switcher */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.5rem',
            backgroundColor: '#0a0b0d',
            padding: '0.4rem',
            borderRadius: '12px',
            marginBottom: '1.8rem',
          }}
        >
          <button
            onClick={() => setBookingType('room')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              padding: '0.6rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: bookingType === 'room' ? 'var(--accent-gold)' : 'transparent',
              color: bookingType === 'room' ? '#000' : 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: '0.78rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
          >
            <BedDouble size={16} /> ROOMS
          </button>

          <button
            onClick={() => setBookingType('table')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              padding: '0.6rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: bookingType === 'table' ? 'var(--accent-gold)' : 'transparent',
              color: bookingType === 'table' ? '#000' : 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: '0.78rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
          >
            <UtensilsCrossed size={16} /> DINING
          </button>

          <button
            onClick={() => setBookingType('event')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              padding: '0.6rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: bookingType === 'event' ? 'var(--accent-gold)' : 'transparent',
              color: bookingType === 'event' ? '#000' : 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: '0.78rem',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
          >
            <PartyPopper size={16} /> BANQUET
          </button>
        </div>

        {confirmed ? (
          <div
            style={{
              padding: '2.5rem 1.5rem',
              borderRadius: '16px',
              backgroundColor: 'rgba(229, 142, 53, 0.1)',
              border: '1px solid var(--accent-gold-border)',
              textAlign: 'center',
            }}
          >
            <CheckCircle2 size={48} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
            <h4 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>Reservation Request Sent!</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Thank you, {formData.name}. Our reservations team will confirm your {bookingType} details via email shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                FULL NAME *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Guest Name"
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  backgroundColor: '#0a0b0d',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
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
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                  PHONE NUMBER
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 555-0100"
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
                    backgroundColor: '#0a0b0d',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '10px',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                  PREFERRED DATE *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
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
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                  NUMBER OF GUESTS
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
                    backgroundColor: '#0a0b0d',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '10px',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6+ Guests</option>
                  <option value="Event">Grand Event (50+)</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                SPECIAL REQUESTS / PREFERENCES
              </label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="High floor room, dietary preferences, event requirements..."
                style={{
                  width: '100%',
                  padding: '0.8rem 1rem',
                  backgroundColor: '#0a0b0d',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '0.9rem',
                  outline: 'none',
                  resize: 'none',
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '0.95rem 1.5rem',
                marginTop: '0.5rem',
              }}
            >
              <span>CONFIRM RESERVATION</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
