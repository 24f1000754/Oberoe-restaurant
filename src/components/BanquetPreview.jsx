import React from 'react';
import { PartyPopper, Users, Sparkles, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BanquetPreview({ onOpenBooking }) {
  const banquetHalls = [
    {
      id: 'grand-ballroom',
      title: 'Grand Golden Ballroom',
      capacity: 'Up to 500 Guests',
      type: 'Weddings & Receptions',
      description: 'A pillarless high-ceiling ballroom featuring crystal chandeliers, customizable mood lighting, and integrated audio-visual systems.',
      placeholderNote: 'Banquet Hall Image Placeholder',
      features: ['Stage & Dance Floor', 'Private Bridal Suite', 'Gourmet Catering Menu', 'Valet Parking'],
    },
    {
      id: 'executive-lounge',
      title: 'Royal Celebration Suite',
      capacity: 'Up to 150 Guests',
      type: 'Banquets & Anniversaries',
      description: 'An elegant venue ideal for engagement parties, birthday galas, corporate dinners, and festive family reunions.',
      placeholderNote: 'Celebration Suite Placeholder',
      features: ['Buffet Dining Setup', 'High-speed Wi-Fi & AV', 'Dedicated Event Manager', 'Flexible Seating'],
    },
  ];

  return (
    <section
      id="banquet"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0f1116',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">CELEBRATIONS & EVENTS</div>
          <h2 className="section-title">
            Grand Banquet & <span className="text-gradient-gold">Event Spaces</span>
          </h2>
          <p className="section-subtitle">
            Host your dream wedding, corporate conference, or anniversary gala in our grand banquet venues designed to leave a lasting impression.
          </p>
        </div>

        {/* Banquet Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2.5rem',
            marginBottom: '4rem',
          }}
        >
          {banquetHalls.map((hall) => (
            <div
              key={hall.id}
              className="card-luxury"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                backgroundColor: '#14161d',
              }}
            >
              <div>
                {/* Visual Placeholder Frame for Future Real Photos */}
                <div
                  style={{
                    height: '240px',
                    borderRadius: '14px',
                    marginBottom: '1.5rem',
                    border: '1px dashed var(--accent-gold-border)',
                    background: 'linear-gradient(135deg, rgba(229, 142, 53, 0.08) 0%, rgba(10, 11, 13, 0.9) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '1.5rem',
                    position: 'relative',
                  }}
                >
                  <PartyPopper size={36} color="var(--accent-gold)" style={{ marginBottom: '0.75rem' }} />
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.3rem',
                      fontWeight: 600,
                      color: '#ffffff',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {hall.title}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--accent-gold)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    [ {hall.placeholderNote} ]
                  </span>
                </div>

                {/* Hall Meta Badges */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span
                    style={{
                      backgroundColor: 'rgba(229, 142, 53, 0.15)',
                      color: 'var(--accent-gold)',
                      border: '1px solid var(--accent-gold-border)',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Users size={14} /> {hall.capacity}
                  </span>
                  <span
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    {hall.type}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem',
                  }}
                >
                  {hall.description}
                </p>

                {/* Features List */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.6rem',
                    marginBottom: '2rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  {hall.features.map((feature, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.8rem',
                        color: '#d1d5db',
                      }}
                    >
                      <CheckCircle2 size={14} color="var(--accent-gold)" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenBooking('event')}
                className="btn-outline-gold"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  padding: '0.85rem 1rem',
                }}
              >
                <span>ENQUIRE FOR EVENTS</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
