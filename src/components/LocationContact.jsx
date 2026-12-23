import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Utensils, PartyPopper } from 'lucide-react';

export default function LocationContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Table Reservation',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'Table Reservation', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0a0b0d',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">LOCATION & CONTACT</div>
          <h2 className="section-title">
            Visit Hotel <span className="text-gradient-gold">Golden In</span>
          </h2>

          {/* Special Feature Badges explicitly requested */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(229, 142, 53, 0.12)',
                border: '1px solid var(--accent-gold-border)',
                padding: '0.45rem 1.2rem',
                borderRadius: '30px',
                color: 'var(--accent-gold)',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Utensils size={18} /> 🍽️ Multi Cuisine Restaurant
            </div>

            <div
              style={{
                backgroundColor: 'rgba(229, 142, 53, 0.12)',
                border: '1px solid var(--accent-gold-border)',
                padding: '0.45rem 1.2rem',
                borderRadius: '30px',
                color: 'var(--accent-gold)',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <PartyPopper size={18} /> 🎉 Banquet Hall for Every Celebrations
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Contact Cards & Info */}
          <div>
            <h3
              style={{
                fontSize: '1.8rem',
                marginBottom: '1.5rem',
                color: '#fff',
              }}
            >
              Get in Touch
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
              {/* Exact Requested Address Card */}
              <div
                className="card-luxury"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  border: '1px solid var(--accent-gold-border)',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(229, 142, 53, 0.15)',
                    padding: '0.65rem',
                    borderRadius: '12px',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.3rem' }}>Hotel & Restaurant Location</h4>
                  <p style={{ fontSize: '0.95rem', color: '#f3f4f6', fontWeight: 600, lineHeight: 1.5 }}>
                    📍 Anjanpir chowk , Lalganj Road , Hajipur , Vaishali
                  </p>
                </div>
              </div>

              {/* Exact Requested Phone Card */}
              <div
                className="card-luxury"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  border: '1px solid var(--accent-gold-border)',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(229, 142, 53, 0.15)',
                    padding: '0.65rem',
                    borderRadius: '12px',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.3rem' }}>Direct Helpline & Reservations</h4>
                  <a
                    href="tel:9122736111"
                    style={{
                      fontSize: '1.2rem',
                      color: 'var(--accent-gold)',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    📞 +91 9122736111 ✌️
                  </a>
                </div>
              </div>

              {/* Hours Card */}
              <div
                className="card-luxury"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(229, 142, 53, 0.15)',
                    padding: '0.65rem',
                    borderRadius: '12px',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.2rem' }}>Restaurant & Banquet Hours</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Open Daily: 11:00 AM – 11:00 PM (Front Desk: 24/7)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div
            className="card-luxury"
            style={{
              padding: '2.5rem',
              backgroundColor: '#13151b',
            }}
          >
            <h3 style={{ fontSize: '1.7rem', color: '#fff', marginBottom: '0.5rem' }}>Reserve or Contact Us</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              Have questions regarding restaurant dining, room stays, or banquet bookings at Hajipur, Vaishali? Send a quick message below.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: '2rem',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(229, 142, 53, 0.12)',
                  border: '1px solid var(--accent-gold-border)',
                  textAlign: 'center',
                }}
              >
                <CheckCircle2 size={42} color="var(--accent-gold)" style={{ marginBottom: '0.75rem' }} />
                <h4 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.4rem' }}>Message Received!</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Thank you, {formData.name}. Our restaurant team will contact you at +91 9122736111.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    YOUR FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Kumar"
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
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9122736111"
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
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      SERVICE CATEGORY
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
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
                      <option value="Table Reservation">🍽️ Multi Cuisine Dining</option>
                      <option value="Banquet Booking">🎉 Banquet Hall Event</option>
                      <option value="Room Booking">🏨 Luxury Room Stay</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    YOUR MESSAGE / SPECIAL REQUIREMENTS
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us your dining timing, guest count or event date..."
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
                    padding: '0.9rem 1.5rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <Send size={16} />
                  <span>SUBMIT INQUIRY</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
