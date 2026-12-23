import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, UtensilsCrossed, PartyPopper, ArrowRight, Sparkles, Utensils } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  const heroImage = "/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png";

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#0a0b0d',
        overflow: 'hidden',
        paddingTop: '6rem',
        paddingBottom: '3rem',
      }}
    >
      {/* 1. Full-Width Background Image Naturally Blending Across the Screen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${heroImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right 15%',
          backgroundRepeat: 'no-repeat',
          zIndex: 1,
        }}
      />

      {/* 2. Soft Cinematic Multi-Layer Overlays (No Hard Split, Smooth Seamless Transition) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(90deg, #0a0b0d 0%, #0a0b0d 22%, rgba(10, 11, 13, 0.92) 38%, rgba(10, 11, 13, 0.65) 58%, rgba(10, 11, 13, 0.25) 80%, transparent 100%),
            linear-gradient(180deg, rgba(10, 11, 13, 0.85) 0%, transparent 22%, transparent 78%, #0a0b0d 100%),
            radial-gradient(circle at 75% 50%, transparent 20%, rgba(10, 11, 13, 0.5) 75%, #0a0b0d 100%)
          `,
          zIndex: 2,
        }}
      />

      {/* 3. Hero Content Container */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
        }}
      >
        <div style={{ maxWidth: '580px' }}>
          {/* Subtle Top Badge */}
          <div
            className="section-badge"
            style={{
              marginBottom: '1.25rem',
              fontSize: '0.75rem',
              letterSpacing: '0.28em',
              fontWeight: 600,
            }}
          >
            WELCOME TO HOTEL GOLDEN IN
          </div>

          {/* Refined Premium Serif Title */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.6rem, 5vw, 4.4rem)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '0.03em',
              marginBottom: '1.1rem',
              color: '#ffffff',
            }}
          >
            HOTEL <span className="text-gradient-gold" style={{ fontWeight: 600 }}>GOLDEN IN</span>
          </h1>

          {/* Sophisticated Tagline */}
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#f3f4f6',
              marginBottom: '1rem',
              lineHeight: 1.35,
              letterSpacing: '0.01em',
            }}
          >
            Stay in Comfort. Experience Exceptional Hospitality.
          </p>

          {/* Clean Description */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.92rem',
              color: '#9ca3af',
              maxWidth: '490px',
              lineHeight: 1.7,
              marginBottom: '2.2rem',
              fontWeight: 400,
            }}
          >
            Immerse yourself in refined luxury, exquisite dining, and grand celebrations in the heart of the city.
          </p>

          {/* Action Buttons Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              marginBottom: '3.5rem',
              alignItems: 'center',
            }}
          >
            <button
              onClick={() => onOpenBooking('room')}
              className="btn-primary"
              style={{ padding: '0.8rem 1.6rem', fontSize: '0.78rem', letterSpacing: '0.08em' }}
            >
              <BedDouble size={16} />
              <span>BOOK A ROOM</span>
              <ArrowRight size={14} />
            </button>

            <button
              onClick={() => onOpenBooking('table')}
              className="btn-secondary"
              style={{ padding: '0.8rem 1.5rem', fontSize: '0.78rem', letterSpacing: '0.08em' }}
            >
              <UtensilsCrossed size={16} />
              <span>RESERVE A TABLE</span>
              <ArrowRight size={14} />
            </button>

            <Link
              to="/banquet"
              className="btn-secondary"
              style={{ padding: '0.8rem 1.5rem', fontSize: '0.78rem', letterSpacing: '0.08em', textDecoration: 'none' }}
            >
              <PartyPopper size={16} />
              <span>BANQUET ENQUIRY</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Bottom Features Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.6rem',
              flexWrap: 'wrap',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {/* Feature 1 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(229, 142, 53, 0.1)',
                  border: '1px solid var(--accent-gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-gold)',
                }}
              >
                <Sparkles size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>
                  LUXURY ROOMS
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Relax in Comfort
                </div>
              </div>
            </div>

            <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-subtle)' }} />

            {/* Feature 2 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(229, 142, 53, 0.1)',
                  border: '1px solid var(--accent-gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-gold)',
                }}
              >
                <Utensils size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>
                  FINE DINING RESTAURANT
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  Delightful Flavors
                </div>
              </div>
            </div>

            <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-subtle)' }} />

            {/* Feature 3 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(229, 142, 53, 0.1)',
                  border: '1px solid var(--accent-gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-gold)',
                }}
              >
                <PartyPopper size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>
                  GRAND BANQUET HALL
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                  For Every Celebration
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
