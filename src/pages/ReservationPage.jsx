import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Phone,
  Printer,
  Sparkles,
} from 'lucide-react';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '7:30 PM',
    guests: '2',
    seatingArea: 'Main Dining Room',
    guestName: '',
    phone: '',
    email: '',
    specialRequest: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [confirmationData, setConfirmationData] = useState(null);

  const timeSlots = [
    '12:30 PM',
    '1:15 PM',
    '2:00 PM',
    '7:00 PM',
    '7:45 PM',
    '8:30 PM',
    '9:15 PM',
    '10:00 PM',
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.guestName || formData.guestName.trim().length < 2) {
      errors.guestName = 'Please enter your full name.';
    }

    if (!formData.phone || formData.phone.trim().length < 6) {
      errors.phone = 'Please enter a valid contact phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    // Simulate API delay & table allocation
    setTimeout(() => {
      setIsLoading(false);
      const resId = 'RES-' + Math.floor(100000 + Math.random() * 900000);
      setConfirmationData({
        reservationId: resId,
        details: { ...formData },
        timestamp: new Date().toLocaleDateString(),
      });
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '5.5rem' }}>
      {/* Header Banner */}
      <section
        style={{
          padding: '3.5rem 0 2rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-badge">TABLE RESERVATIONS</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', fontWeight: 700, textTransform: 'uppercase' }}>
            Reserve a <span className="text-gradient-gold">Dining Table</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '650px', margin: '0 auto' }}>
            Hotel Golden In — Anjanpir chowk, Lalganj Road, Hajipur, Vaishali | Helpline: 📞 +91 9122736111
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section style={{ padding: '4rem 0 6rem 0' }}>
        <div className="container">
          {confirmationData ? (
            /* SUCCESS CONFIRMATION SCREEN */
            <div
              className="card-luxury"
              style={{
                maxWidth: '720px',
                margin: '0 auto',
                padding: '3rem',
                backgroundColor: '#13151b',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: '24px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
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
                <CheckCircle2 size={36} />
              </div>

              <h2 style={{ fontSize: '2.2rem', color: '#fff', marginBottom: '0.4rem' }}>
                Table Reserved Successfully!
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Thank you, <strong style={{ color: '#fff' }}>{confirmationData.details.guestName}</strong>. We look forward to welcoming you at Hotel Golden In Multi Cuisine Restaurant.
              </p>

              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(229, 142, 53, 0.15)',
                  border: '1px dashed var(--accent-gold-border)',
                  padding: '0.6rem 1.6rem',
                  borderRadius: '30px',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--accent-gold)',
                  marginBottom: '2rem',
                }}
              >
                RESERVATION ID: {confirmationData.reservationId}
              </div>

              {/* Table Details Summary Card */}
              <div
                style={{
                  backgroundColor: '#0a0b0d',
                  borderRadius: '16px',
                  padding: '1.75rem',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left',
                  marginBottom: '2rem',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                  Reservation Summary
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Reservation Date:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.date}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Time Slot:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.time}</div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Guests Count:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.guests} Person(s)</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Seating Area:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.seatingArea}</div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Contact Phone:</span>
                    <div style={{ fontWeight: 700, color: 'var(--accent-gold)', marginTop: '2px' }}>{confirmationData.details.phone}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Venue Address:</span>
                    <div style={{ fontWeight: 600, color: '#fff', marginTop: '2px', fontSize: '0.8rem' }}>
                      Anjanpir chowk, Lalganj Road, Hajipur
                    </div>
                  </div>
                </div>

                {confirmationData.details.specialRequest && (
                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginTop: '1rem', fontSize: '0.88rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Special Notes:</span>
                    <p style={{ color: '#d1d5db', marginTop: '2px', fontStyle: 'italic' }}>
                      "{confirmationData.details.specialRequest}"
                    </p>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={handlePrint} className="btn-secondary" style={{ padding: '0.8rem 1.6rem' }}>
                  <Printer size={16} /> PRINT RECEIPT
                </button>
                <Link to="/restaurant" className="btn-primary" style={{ padding: '0.8rem 1.6rem' }}>
                  BACK TO RESTAURANT
                </Link>
              </div>
            </div>
          ) : (
            /* FORM */
            <div
              className="card-luxury"
              style={{
                maxWidth: '750px',
                margin: '0 auto',
                padding: '3rem',
                backgroundColor: '#13151b',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: '24px',
              }}
            >
              <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '0.5rem' }}>Table Reservation Details</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Please fill out the form below to secure your dining table at Hotel Golden In Multi Cuisine Restaurant.
                </p>
              </div>

              {errorMessage && (
                <div
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#f87171',
                    fontSize: '0.88rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  <AlertCircle size={18} /> {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Date & Time Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      RESERVATION DATE *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      TIME SLOT *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests & Seating Area */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      NUMBER OF GUESTS *
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => handleInputChange('guests', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="1">1 Person (Single)</option>
                      <option value="2">2 Persons (Couple Table)</option>
                      <option value="4">4 Persons (Family Table)</option>
                      <option value="6">6 Persons (Large Family)</option>
                      <option value="8">8+ Persons (Group Feast)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      SEATING PREFERENCE
                    </label>
                    <select
                      value={formData.seatingArea}
                      onChange={(e) => handleInputChange('seatingArea', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="Main Dining Room">Main Dining Room</option>
                      <option value="Private Family Section">Private Family Section</option>
                      <option value="VIP Booth">VIP Mood-Lit Booth</option>
                    </select>
                  </div>
                </div>

                {/* Personal Guest Details */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    YOUR FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.guestName}
                    onChange={(e) => handleInputChange('guestName', e.target.value)}
                    placeholder="e.g. Ramesh Singh"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#0a0b0d',
                      border: formErrors.guestName ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                  {formErrors.guestName && (
                    <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                      {formErrors.guestName}
                    </span>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+91 9122736111"
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: formErrors.phone ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                    {formErrors.phone && (
                      <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                        {formErrors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="ramesh@example.com"
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: formErrors.email ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                    {formErrors.email && (
                      <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                        {formErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    SPECIAL REQUESTS & DIETARY NOTES
                  </label>
                  <textarea
                    rows={3}
                    value={formData.specialRequest}
                    onChange={(e) => handleInputChange('specialRequest', e.target.value)}
                    placeholder="e.g. Birthday cake request, high chair for toddler, less spicy food..."
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#0a0b0d',
                      border: '1px solid var(--border-medium)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                      resize: 'none',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '1.1rem',
                    fontSize: '0.95rem',
                    opacity: isLoading ? 0.7 : 1,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    marginTop: '0.5rem',
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>RESERVING TABLE...</span>
                    </>
                  ) : (
                    <>
                      <UtensilsCrossed size={18} />
                      <span>RESERVE TABLE</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
