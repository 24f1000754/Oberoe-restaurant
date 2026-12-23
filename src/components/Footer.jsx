import React, { useState } from 'react';
import { Crown, Send, Check } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms & Suites', href: '/rooms' },
    { name: 'Multi Cuisine Restaurant', href: '/restaurant' },
    { name: 'Food Menu', href: '/restaurant/menu' },
    { name: 'Table Reservation', href: '/restaurant/reservation' },
    { name: 'Banquet & Events', href: '/#banquet' },
    { name: 'Contact & Location', href: '/#contact' },
  ];

  return (
    <footer
      style={{
        backgroundColor: '#07080a',
        color: '#9ca3af',
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        borderTop: '1px solid var(--accent-gold-border)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem',
          }}
        >
          {/* Column 1: Brand & Intro */}
          <div style={{ maxWidth: '340px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1.2rem',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(229, 142, 53, 0.2)',
                  border: '1px solid var(--accent-gold-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-gold)',
                }}
              >
                <Crown size={18} />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#fff',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                HOTEL GOLDEN IN
              </span>
            </div>

            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: '1.2rem' }}>
              Elevating hospitality and gourmet dining in Hajipur, Vaishali. Experience multi-cuisine dining, luxury rooms, and grand celebrations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
              <div>🍽️ Multi Cuisine Restaurant</div>
              <div>🎉 Banquet Hall for Every Celebrations</div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: '#fff',
                textTransform: 'uppercase',
                marginBottom: '1.4rem',
              }}
            >
              QUICK LINKS
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    style={{
                      textDecoration: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.target.style.color = 'var(--accent-gold)')}
                    onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Exact Address & Contact Info */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: '#fff',
                textTransform: 'uppercase',
                marginBottom: '1.4rem',
              }}
            >
              CONTACT & ADDRESS
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem', color: '#e5e7eb' }}>
              <div style={{ lineHeight: 1.5, color: '#fff', fontWeight: 600 }}>
                📍 Anjanpir chowk , Lalganj Road , Hajipur , Vaishali
              </div>
              <a
                href="tel:9122736111"
                style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 800, fontSize: '1.05rem' }}
              >
                📞 9122736111 ✌️
              </a>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                🕒 Restaurant Timing: 11:00 AM – 11:00 PM
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: '#fff',
                textTransform: 'uppercase',
                marginBottom: '1.4rem',
              }}
            >
              NEWSLETTER
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', lineHeight: 1.6 }}>
              Subscribe for chef special offers, banquet updates, and seasonal festival discounts.
            </p>

            {subscribed ? (
              <div
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(229, 142, 53, 0.15)',
                  border: '1px solid var(--accent-gold-border)',
                  color: 'var(--accent-gold)',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Check size={16} /> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleNewsletter} style={{ display: 'flex', gap: '0.4rem' }}>
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    flex: 1,
                    padding: '0.75rem 1rem',
                    backgroundColor: '#13151b',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '0.85rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    padding: '0.75rem 1.2rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                  }}
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider Line */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'var(--border-subtle)',
            marginBottom: '2rem',
          }}
        />

        {/* Bottom Copyright & Legal Links */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>© {new Date().getFullYear()} Hotel Golden In — Hajipur, Vaishali. All Rights Reserved.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#privacy" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
              Privacy Policy
            </a>
            <a href="#terms" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
