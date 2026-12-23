import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { ROOMS_DATA } from '../data/roomsData';
import {
  calculateNights,
  calculatePricingBreakdown,
  validateBookingForm,
  submitHotelBooking,
} from '../services/bookingService';
import {
  Calendar,
  Users,
  BedDouble,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  ArrowLeft,
  Printer,
  Sparkles,
  CreditCard,
} from 'lucide-react';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Get pre-selected roomId or default to first room
  const initialRoomId = searchParams.get('roomId') || ROOMS_DATA[0].id;
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId);

  // Helper to generate default dates (Check-in = tomorrow, Check-out = 2 days after tomorrow)
  const getTodayPlusDays = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    checkIn: getTodayPlusDays(1),
    checkOut: getTodayPlusDays(3),
    adults: '2',
    children: '0',
    numberOfRooms: '1',
    guestName: '',
    phone: '',
    email: '',
    specialRequests: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [confirmationData, setConfirmationData] = useState(null);

  // Find currently selected room object
  const currentRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  // Dynamic pricing calculation
  const nightsCount = calculateNights(formData.checkIn, formData.checkOut);
  const pricing = calculatePricingBreakdown(
    currentRoom.pricePerNight,
    nightsCount,
    parseInt(formData.numberOfRooms, 10)
  );

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: null }));
    }
    if (errorMessage) setErrorMessage(null);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const validation = validateBookingForm(formData);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    const bookingPayload = {
      room: {
        id: currentRoom.id,
        name: currentRoom.name,
        pricePerNight: currentRoom.pricePerNight,
      },
      dates: {
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        nights: nightsCount,
      },
      occupancy: {
        adults: parseInt(formData.adults, 10),
        children: parseInt(formData.children, 10),
        numberOfRooms: parseInt(formData.numberOfRooms, 10),
      },
      guest: {
        name: formData.guestName,
        email: formData.email,
        phone: formData.phone,
        specialRequests: formData.specialRequests,
      },
      pricing: pricing,
    };

    try {
      const response = await submitHotelBooking(bookingPayload);
      setConfirmationData(response);
    } catch (err) {
      setErrorMessage(err.message || 'Booking submission failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '6rem' }}>
      {/* Header Banner */}
      <section
        style={{
          padding: '3rem 0 2rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-badge">RESERVATION PORTAL</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 700, textTransform: 'uppercase' }}>
            Hotel Room <span className="text-gradient-gold">Booking</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Instant reservation with zero booking fees and flexible cancellation.
          </p>
        </div>
      </section>

      {/* Main Form & Summary Section */}
      <section style={{ padding: '4rem 0 6rem 0' }}>
        <div className="container">
          {confirmationData ? (
            /* SUCCESS CONFIRMATION SCREEN */
            <div
              className="card-luxury"
              style={{
                maxWidth: '780px',
                margin: '0 auto',
                padding: '3rem',
                backgroundColor: '#13151b',
                border: '1px solid var(--accent-gold-border)',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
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
                  Booking Confirmed!
                </h2>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  Thank you, <strong style={{ color: '#fff' }}>{confirmationData.details.guest.name}</strong>. Your reservation request has been processed successfully.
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
                    marginTop: '1rem',
                  }}
                >
                  BOOKING REF: {confirmationData.bookingReference}
                </div>
              </div>

              {/* Confirmation Details Table */}
              <div
                style={{
                  backgroundColor: '#0a0b0d',
                  borderRadius: '16px',
                  padding: '1.75rem',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '2rem',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1.2rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
                  Reservation Details Summary
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Reserved Room:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.room.name}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Number of Rooms:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.occupancy.numberOfRooms} Room(s)</div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Check-in Date:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.dates.checkIn}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Check-out Date:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.dates.checkOut} ({confirmationData.details.dates.nights} night/s)</div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Guest Contact:</span>
                    <div style={{ fontWeight: 700, color: '#fff', marginTop: '2px' }}>{confirmationData.details.guest.email}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Total Amount:</span>
                    <div style={{ fontWeight: 700, color: 'var(--accent-gold)', fontSize: '1.1rem', marginTop: '2px' }}>
                      ${confirmationData.details.pricing.totalAmount}
                    </div>
                  </div>
                </div>

                {confirmationData.details.guest.specialRequests && (
                  <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', fontSize: '0.88rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Special Requests:</span>
                    <p style={{ color: '#d1d5db', marginTop: '2px', fontStyle: 'italic' }}>
                      "{confirmationData.details.guest.specialRequests}"
                    </p>
                  </div>
                )}
              </div>

              {/* Confirmation Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button onClick={handlePrint} className="btn-secondary" style={{ padding: '0.8rem 1.6rem' }}>
                  <Printer size={16} /> PRINT RECEIPT
                </button>
                <Link to="/" className="btn-primary" style={{ padding: '0.8rem 1.6rem' }}>
                  RETURN HOME
                </Link>
              </div>
            </div>
          ) : (
            /* FORM & LIVE SUMMARY LAYOUT */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '3rem',
                alignItems: 'start',
              }}
            >
              {/* Left Column: Booking Form */}
              <div className="card-luxury" style={{ padding: '2.5rem', backgroundColor: '#13151b' }}>
                <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '0.4rem' }}>Guest & Reservation Details</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                  Please fill in your stay details below. All fields marked with * are required.
                </p>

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

                <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Select Room Dropdown */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      SELECT ROOM / SUITE *
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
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
                      {ROOMS_DATA.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — ${room.pricePerNight} / night
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                        CHECK-IN DATE *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkIn}
                        onChange={(e) => handleInputChange('checkIn', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1rem',
                          backgroundColor: '#0a0b0d',
                          border: formErrors.checkIn ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '0.92rem',
                          outline: 'none',
                        }}
                      />
                      {formErrors.checkIn && (
                        <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                          {formErrors.checkIn}
                        </span>
                      )}
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                        CHECK-OUT DATE *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkOut}
                        onChange={(e) => handleInputChange('checkOut', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1rem',
                          backgroundColor: '#0a0b0d',
                          border: formErrors.checkOut ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '0.92rem',
                          outline: 'none',
                        }}
                      />
                      {formErrors.checkOut && (
                        <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                          {formErrors.checkOut}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Occupancy Row (Adults, Children, Rooms) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem' }}>
                        ADULTS
                      </label>
                      <select
                        value={formData.adults}
                        onChange={(e) => handleInputChange('adults', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem 0.75rem',
                          backgroundColor: '#0a0b0d',
                          border: '1px solid var(--border-medium)',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      >
                        <option value="1">1 Adult</option>
                        <option value="2">2 Adults</option>
                        <option value="3">3 Adults</option>
                        <option value="4">4 Adults</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem' }}>
                        CHILDREN
                      </label>
                      <select
                        value={formData.children}
                        onChange={(e) => handleInputChange('children', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem 0.75rem',
                          backgroundColor: '#0a0b0d',
                          border: '1px solid var(--border-medium)',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      >
                        <option value="0">0 Children</option>
                        <option value="1">1 Child</option>
                        <option value="2">2 Children</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem' }}>
                        NO. OF ROOMS
                      </label>
                      <select
                        value={formData.numberOfRooms}
                        onChange={(e) => handleInputChange('numberOfRooms', e.target.value)}
                        style={{
                          width: '100%',
                          padding: '0.85rem 0.75rem',
                          backgroundColor: '#0a0b0d',
                          border: '1px solid var(--border-medium)',
                          borderRadius: '10px',
                          color: '#fff',
                          fontSize: '0.9rem',
                          outline: 'none',
                        }}
                      >
                        <option value="1">1 Room</option>
                        <option value="2">2 Rooms</option>
                        <option value="3">3 Rooms</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest Personal Info */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      FULL GUEST NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.guestName}
                      onChange={(e) => handleInputChange('guestName', e.target.value)}
                      placeholder="e.g. Alexander Wright"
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

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="alexander@example.com"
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

                    <div>
                      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                        PHONE NUMBER *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 (555) 019-2831"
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
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      SPECIAL REQUESTS & PREFERENCES
                    </label>
                    <textarea
                      rows={3}
                      value={formData.specialRequests}
                      onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                      placeholder="e.g. Quiet corner room, early check-in request, extra pillows..."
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

                  {/* Submit Button */}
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
                    }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>PROCESSING RESERVATION...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={18} />
                        <span>CONFIRM BOOKING</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Right Column: Live Booking Summary Panel */}
              <div
                className="card-luxury"
                style={{
                  padding: '2rem',
                  backgroundColor: '#14161d',
                  border: '1px solid var(--accent-gold-border)',
                  position: 'sticky',
                  top: '7.5rem',
                }}
              >
                <h3 style={{ fontSize: '1.35rem', color: '#fff', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
                  Live Booking Summary
                </h3>

                {/* Selected Room Preview Card */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
                  <div
                    className="img-container"
                    style={{ width: '80px', height: '80px', borderRadius: '12px', flexShrink: 0 }}
                  >
                    <img src={currentRoom.mainImage} alt={currentRoom.name} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff' }}>{currentRoom.name}</h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginTop: '2px' }}>{currentRoom.bedType}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{currentRoom.capacity}</div>
                  </div>
                </div>

                {/* Calculation Breakdown */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Rate Per Night:</span>
                    <span style={{ color: '#fff', fontWeight: 600 }}>${pricing.pricePerNight}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Length of Stay:</span>
                    <span style={{ color: '#fff', fontWeight: 600 }}>{pricing.nights} Night(s)</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Number of Rooms:</span>
                    <span style={{ color: '#fff', fontWeight: 600 }}>{pricing.numberOfRooms} Room(s)</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Room Subtotal:</span>
                    <span style={{ color: '#fff', fontWeight: 600 }}>${pricing.roomSubtotal}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                    <span>Taxes & Luxury Fee (12%):</span>
                    <span style={{ color: '#fff', fontWeight: 600 }}>${pricing.taxesAndFees}</span>
                  </div>
                </div>

                {/* Total Line */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--accent-gold-border)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>TOTAL AMOUNT</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                    ${pricing.totalAmount}
                  </span>
                </div>

                {/* Assurance Badges */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShieldCheck size={16} color="var(--accent-gold)" />
                    <span>Free cancellation up to 48 hours before check-in</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--accent-gold)" />
                    <span>Backend & Database Integration Ready</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
