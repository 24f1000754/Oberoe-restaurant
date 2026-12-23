import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../data/databaseService';
import {
  PartyPopper,
  Users,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Award,
  Music,
  MapPin,
  Phone,
  Printer,
  ChevronRight,
} from 'lucide-react';

export default function BanquetPage() {
  const [formData, setFormData] = useState({
    organizerName: '',
    email: '',
    phone: '',
    eventType: 'Wedding Reception',
    eventDate: '',
    guestCount: '150-250 Guests',
    hallPreference: 'Grand Golden Ballroom',
    requirements: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const banquetHalls = [
    {
      id: 'ballroom',
      name: 'Grand Golden Ballroom',
      capacity: 'Up to 500 Guests',
      tag: 'GRAND WEDDINGS & RECEPTIONS',
      description: 'Pillarless luxury ballroom featuring crystal chandeliers, customizable stage lighting, built-in surround audio, and an attached VIP bridal lounge.',
      image: '/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png',
      features: ['Pillarless High Ceiling', 'Private Bridal Suite', 'Multi-Cuisine Buffet Setup', 'Valet Parking Assistance'],
    },
    {
      id: 'suite',
      name: 'Royal Celebration Suite',
      capacity: 'Up to 180 Guests',
      tag: 'BIRTHDAYS & ANNIVERSARIES',
      description: 'Intimate mood-lit celebration hall ideal for engagement parties, birthday celebrations, family reunions, and executive corporate dinners.',
      image: '/assets/unnamed (1).jpg',
      features: ['Flexible Seating Layouts', 'High-Speed Wi-Fi & AV Screen', 'Dedicated Event Coordinator', 'Live Tandoor & Grill Station'],
    },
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

    if (!formData.organizerName || formData.organizerName.trim().length < 2) {
      errors.organizerName = 'Please enter organizer full name.';
    }

    if (!formData.phone || formData.phone.trim().length < 6) {
      errors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.eventDate) {
      errors.eventDate = 'Please select your preferred event date.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const enquiry = db.banquet.add(formData);
      setSubmittedData(enquiry);
    }, 1000);
  };

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '5.5rem' }}>
      {/* Hero Header */}
      <section
        style={{
          position: 'relative',
          padding: '5rem 0 3.5rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-badge">🎉 BANQUET HALL FOR EVERY CELEBRATIONS</div>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', fontWeight: 700, textTransform: 'uppercase' }}>
            Grand Banquet & <span className="text-gradient-gold">Event Spaces</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto 1.5rem auto' }}>
            Located at Anjanpir chowk, Lalganj Road, Hajipur, Vaishali. Host your dream wedding, engagement, corporate gala, or family celebration in elegance.
          </p>
          <div style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
            📞 Event Manager Helpline: +91 9122736111
          </div>
        </div>
      </section>

      {/* Banquet Spaces Grid */}
      <section style={{ padding: '5rem 0', backgroundColor: '#0a0b0d', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-badge">OUR VENUES</div>
            <h2 className="section-title">
              Crafted for <span className="text-gradient-gold">Unforgettable Moments</span>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {banquetHalls.map((hall) => (
              <div
                key={hall.id}
                className="card-luxury"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#13151b',
                }}
              >
                <div>
                  <div className="img-container" style={{ height: '240px', position: 'relative' }}>
                    <img src={hall.image} alt={hall.name} />
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: 'rgba(10, 11, 13, 0.85)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid var(--accent-gold-border)',
                        padding: '0.35rem 0.9rem',
                        borderRadius: '20px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--accent-gold)',
                        letterSpacing: '0.12em',
                      }}
                    >
                      {hall.tag}
                    </div>
                  </div>

                  <div style={{ padding: '1.75rem' }}>
                    <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '0.5rem' }}>{hall.name}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--accent-gold)', fontWeight: 700, marginBottom: '1rem' }}>
                      👥 {hall.capacity}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {hall.description}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.6rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {hall.features.map((feat, idx) => (
                        <div key={idx} style={{ fontSize: '0.78rem', color: '#d1d5db', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <CheckCircle2 size={14} color="var(--accent-gold)" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 1.75rem 1.75rem 1.75rem' }}>
                  <a
                    href="#enquiry-form"
                    className="btn-outline-gold"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.8rem' }}
                  >
                    <span>ENQUIRE FOR THIS HALL</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banquet Enquiry Form */}
      <section id="enquiry-form" style={{ padding: '6rem 0', backgroundColor: '#0f1116' }}>
        <div className="container">
          {submittedData ? (
            <div
              className="card-luxury"
              style={{
                maxWidth: '700px',
                margin: '0 auto',
                padding: '3rem',
                backgroundColor: '#13151b',
                border: '1px solid var(--accent-gold-border)',
                borderRadius: '24px',
                textAlign: 'center',
              }}
            >
              <CheckCircle2 size={48} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '0.5rem' }}>Banquet Enquiry Received!</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Thank you, <strong style={{ color: '#fff' }}>{submittedData.organizerName}</strong>. Our Banquet Manager will contact you at +91 9122736111 shortly to discuss hall setup and catering packages.
              </p>

              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: 'rgba(229, 142, 53, 0.15)',
                  border: '1px dashed var(--accent-gold-border)',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '30px',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--accent-gold)',
                  marginBottom: '1.5rem',
                }}
              >
                ENQUIRY REF: {submittedData.id}
              </div>

              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <Link to="/" className="btn-primary" style={{ padding: '0.8rem 1.8rem' }}>
                  RETURN HOME
                </Link>
              </div>
            </div>
          ) : (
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
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div className="section-badge">EVENT INQUIRY</div>
                <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '0.5rem' }}>Plan Your Celebration</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Fill out your event requirements below to receive custom menu packages and hall availability in Hajipur, Vaishali.
                </p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    ORGANIZER FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.organizerName}
                    onChange={(e) => handleInputChange('organizerName', e.target.value)}
                    placeholder="e.g. Vikram Singh"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#0a0b0d',
                      border: formErrors.organizerName ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                  {formErrors.organizerName && (
                    <span style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '4px', display: 'block' }}>
                      {formErrors.organizerName}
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
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="vikram@example.com"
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
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      EVENT TYPE
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => handleInputChange('eventType', e.target.value)}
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
                    >
                      <option value="Wedding Reception">Wedding Reception</option>
                      <option value="Engagement Ceremony">Engagement Ceremony</option>
                      <option value="Birthday Celebration">Birthday Party</option>
                      <option value="Corporate Conference">Corporate Summit</option>
                      <option value="Anniversary Gala">Anniversary Gala</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      PREFERRED DATE *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => handleInputChange('eventDate', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        backgroundColor: '#0a0b0d',
                        border: formErrors.eventDate ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                        borderRadius: '10px',
                        color: '#fff',
                        fontSize: '0.92rem',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      EXPECTED GUESTS
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => handleInputChange('guestCount', e.target.value)}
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
                    >
                      <option value="50-100 Guests">50 – 100 Guests</option>
                      <option value="150-250 Guests">150 – 250 Guests</option>
                      <option value="300-500 Guests">300 – 500 Guests</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                      HALL PREFERENCE
                    </label>
                    <select
                      value={formData.hallPreference}
                      onChange={(e) => handleInputChange('hallPreference', e.target.value)}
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
                    >
                      <option value="Grand Golden Ballroom">Grand Golden Ballroom</option>
                      <option value="Royal Celebration Suite">Royal Celebration Suite</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#d1d5db', marginBottom: '0.4rem', letterSpacing: '0.05em' }}>
                    SPECIAL EVENT REQUIREMENTS & CATERING NOTES
                  </label>
                  <textarea
                    rows={3}
                    value={formData.requirements}
                    onChange={(e) => handleInputChange('requirements', e.target.value)}
                    placeholder="Describe audio/visual requirements, seating style, special food menu items..."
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
                  }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>SUBMITTING BANQUET ENQUIRY...</span>
                    </>
                  ) : (
                    <>
                      <PartyPopper size={18} />
                      <span>SUBMIT BANQUET ENQUIRY</span>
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
