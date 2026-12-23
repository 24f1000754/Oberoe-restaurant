import React, { useState } from 'react';
import { UtensilsCrossed, Sparkles, Clock, Wine, Flame, ChevronRight } from 'lucide-react';

export default function RestaurantPreview({ onOpenBooking }) {
  const restaurantItems = [
    {
      id: 1,
      title: 'Gourmet Culinary Dining',
      category: 'CHEF\'S SPECIALTY',
      description: 'Masterfully prepared dishes combining local spices with international gourmet techniques.',
      image: '/assets/unnamed.jpg',
      tag: 'Chef Signature',
    },
    {
      id: 2,
      title: 'Warm & Elegant Ambiance',
      category: 'FINE AMBIANCE',
      description: 'A plush, mood-lit dining atmosphere designed for romantic dinners, family feasts, and business meals.',
      image: '/assets/unnamed (1).jpg',
      tag: 'Luxury Seating',
    },
    {
      id: 3,
      title: 'Artisanal Drinks & Hospitality',
      category: 'BAR & LOUNGE',
      description: 'Handcrafted signature cocktails, vintage beverages, and impeccable table side service.',
      image: '/assets/unnamed1.jpg',
      tag: 'Signature Lounge',
    },
  ];

  return (
    <section
      id="restaurant"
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
          <div className="section-badge">CULINARY EXCELLENCE</div>
          <h2 className="section-title">
            The Golden In <span className="text-gradient-gold">Dining Experience</span>
          </h2>
          <p className="section-subtitle">
            Immerse your senses in a symphony of flavors, crafted with fresh ingredients and served in an atmosphere of quiet luxury.
          </p>
        </div>

        {/* 3 Premium Image Cards (Maison Savour layout) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginBottom: '4rem',
          }}
        >
          {restaurantItems.map((item) => (
            <div
              key={item.id}
              className="card-luxury"
              style={{
                padding: 0,
                overflow: 'hidden',
                backgroundColor: '#13151b',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Image Container */}
              <div
                className="img-container"
                style={{
                  height: '260px',
                  borderRadius: '18px 18px 0 0',
                  position: 'relative',
                }}
              >
                <img src={item.image} alt={item.title} />
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    backgroundColor: 'rgba(10, 11, 13, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid var(--accent-gold-border)',
                    padding: '0.35rem 0.9rem',
                    borderRadius: '20px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--accent-gold)',
                    letterSpacing: '0.1em',
                  }}
                >
                  {item.tag}
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      color: 'var(--accent-gold)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {item.category}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.5rem',
                      marginBottom: '0.75rem',
                      color: '#ffffff',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Clock size={14} color="var(--accent-gold)" /> 11:00 AM – 11:00 PM
                  </span>

                  <button
                    onClick={() => onOpenBooking('table')}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--accent-gold)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      letterSpacing: '0.08em',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      transition: 'var(--transition-fast)',
                    }}
                  >
                    RESERVE TABLE <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Center CTA Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={() => onOpenBooking('table')}
            className="btn-primary"
            style={{ padding: '0.9rem 2.2rem' }}
          >
            <UtensilsCrossed size={18} />
            <span>RESERVE A DINING TABLE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
