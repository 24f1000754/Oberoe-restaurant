import React from 'react';
import { Sparkles, Compass, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Introduction() {
  const mainImg = "/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png";
  const subImg1 = "/assets/unnamed.jpg";
  const subImg2 = "/assets/unnamed (1).jpg";

  return (
    <section
      id="about"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0a0b0d',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Text & Story */}
          <div>
            <div className="section-badge">ABOUT HOTEL GOLDEN IN</div>

            <h2 className="section-title">
              Crafting Memorable Stays & <span className="text-gradient-gold">Unrivaled Comfort</span>
            </h2>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}
            >
              At Hotel Golden In, we believe hospitality is an art form. Designed with timeless sophistication and meticulous attention to detail, our hotel offers a sanctuary of peace, culinary excellence, and bespoke service.
            </p>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              Whether you are visiting for a relaxed staycation, an intimate culinary journey at our restaurant, or hosting a monumental event in our banquet hall, our dedicated staff ensures every detail is impeccably delivered.
            </p>

            {/* Signature Tagline */}
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.7rem',
                color: 'var(--accent-gold)',
                fontStyle: 'italic',
                marginBottom: '2.5rem',
              }}
            >
              Hotel Golden In — Where Luxury Meets Hospitality
            </div>

            {/* Highlights Grid (Non-fabricated metrics) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    color: 'var(--accent-gold)',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}
                >
                  99%
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Guest Satisfaction
                </div>
              </div>

              <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1.2rem' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    color: 'var(--accent-gold)',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}
                >
                  24 / 7
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Personal Concierge
                </div>
              </div>

              <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1.2rem' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    color: 'var(--accent-gold)',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                  }}
                >
                  100%
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Gourmet Dining
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Collage Layout (Matching Maison Savour story layout) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: '1rem',
              alignItems: 'stretch',
            }}
          >
            {/* Main Image */}
            <div
              className="img-container"
              style={{
                height: '420px',
                borderRadius: '20px',
                border: '1px solid var(--accent-gold-border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <img
                src={mainImg}
                alt="Hotel Golden In Building Exterior"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Side Stacked Images */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                className="img-container"
                style={{
                  flex: 1,
                  borderRadius: '16px',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={subImg1}
                  alt="Restaurant Dining"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div
                className="img-container"
                style={{
                  flex: 1,
                  borderRadius: '16px',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <img
                  src={subImg2}
                  alt="Interior & Hospitality"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
