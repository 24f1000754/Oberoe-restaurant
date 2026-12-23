import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

/* 
  ==========================================================================
  EDITABLE TESTIMONIALS DATA
  You can easily add, remove, or modify guest reviews in the array below.
  ==========================================================================
*/
export const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: 'Frieron M.',
    role: 'Frequent Business Traveler',
    rating: 5,
    comment: 'The room comfort and front desk hospitality was exceptional. The dining experience at the restaurant exceeded all my expectations.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Christian P.',
    role: 'Entrepreneur & Event Host',
    rating: 5,
    comment: 'One of the best hotel and banquet experiences we have had. Beautiful presentation, seamless event organization, and incredible flavor.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Mikasa L.',
    role: 'Travel Influencer',
    rating: 5,
    comment: 'Stayed at Hotel Golden In during our holiday trip. Immaculate rooms, prompt service, and the aesthetic ambiance is truly top tier.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0f1116',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* Section Header with Maison Savour Style Rating Badge */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge">WHAT OUR GUESTS SAY</div>

          <h2 className="section-title">
            Unforgettable <span className="text-gradient-gold">Experiences</span>
          </h2>

          {/* Rating Summary (Maison Savour style) */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.8rem',
              backgroundColor: 'rgba(19, 21, 27, 0.9)',
              padding: '0.6rem 1.6rem',
              borderRadius: '50px',
              border: '1px solid var(--accent-gold-border)',
              marginTop: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', gap: '3px', color: 'var(--accent-gold)' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="var(--accent-gold)" color="var(--accent-gold)" />
              ))}
            </div>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#fff',
              }}
            >
              4.9 / 5.0
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              From verified guest reviews
            </span>
          </div>
        </div>

        {/* Testimonials Grid (Maison Savour 3-card layout) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="card-luxury"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: '#14161d',
                padding: '2rem',
              }}
            >
              <div>
                {/* Header with Avatar & Quote Icon */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.2rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <img
                      src={item.avatar}
                      alt={item.name}
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1px solid var(--accent-gold-border)',
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)' }}>
                        {item.role}
                      </div>
                    </div>
                  </div>

                  {/* Gold Quote Mark Icon */}
                  <Quote size={28} color="var(--accent-gold)" style={{ opacity: 0.8 }} />
                </div>

                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem', color: 'var(--accent-gold)' }}>
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />
                  ))}
                </div>

                {/* Comment */}
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#d1d5db',
                    lineHeight: 1.7,
                    fontStyle: 'italic',
                    marginBottom: '1.5rem',
                  }}
                >
                  "{item.comment}"
                </p>
              </div>

              {/* Decorative Card Divider Line */}
              <div
                style={{
                  height: '1px',
                  backgroundColor: 'var(--border-subtle)',
                  width: '100%',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
