import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Crown, CalendarCheck, Lock } from 'lucide-react';

export default function Navbar({ onOpenSearch, onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/', hash: '' },
    { name: 'ROOMS', path: '/rooms', hash: '' },
    { name: 'RESTAURANT', path: '/restaurant', hash: '' },
    { name: 'BANQUET', path: '/banquet', hash: '' },
    { name: 'GALLERY', path: '/', hash: '#gallery' },
    { name: 'ABOUT US', path: '/', hash: '#about' },
    { name: 'CONTACT', path: '/', hash: '#contact' },
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);

    if (link.path === '/rooms' || link.path === '/restaurant' || link.path === '/banquet') {
      navigate(link.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate('/' + link.hash);
      setTimeout(() => {
        if (link.hash) {
          const el = document.querySelector(link.hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (link.hash) {
        const el = document.querySelector(link.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const isActive = (link) => {
    if (link.path === '/rooms' && location.pathname.startsWith('/rooms')) return true;
    if (link.path === '/restaurant' && location.pathname.startsWith('/restaurant')) return true;
    if (link.path === '/banquet' && location.pathname.startsWith('/banquet')) return true;
    if (link.path === '/' && location.pathname === '/' && !location.hash && !link.hash) return true;
    return false;
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundColor: isScrolled ? 'rgba(10, 11, 13, 0.94)' : 'rgba(10, 11, 13, 0.6)',
        backdropFilter: isScrolled ? 'blur(16px)' : 'blur(8px)',
        borderBottom: isScrolled ? '1px solid rgba(229, 142, 53, 0.2)' : '1px solid rgba(255, 255, 255, 0.05)',
        padding: isScrolled ? '0.85rem 0' : '1.2rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand / Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            color: '#fff',
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(229, 142, 53, 0.25) 0%, rgba(217, 119, 6, 0.1) 100%)',
              border: '1px solid var(--accent-gold-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-gold)',
            }}
          >
            <Crown size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.45rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                lineHeight: 1,
                color: '#ffffff',
                textTransform: 'uppercase',
              }}
            >
              HOTEL GOLDEN IN
            </span>
            <span
              style={{
                fontSize: '0.62rem',
                letterSpacing: '0.35em',
                color: 'var(--accent-gold)',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginTop: '3px',
              }}
            >
              LUXURY HOTEL & SUITES
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.8rem',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path + link.hash}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link);
              }}
              style={{
                textDecoration: 'none',
                color: isActive(link) ? 'var(--accent-gold)' : '#d1d5db',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                transition: 'color 0.25s ease',
                position: 'relative',
                padding: '0.3rem 0',
              }}
            >
              {link.name}
              {isActive(link) && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: 'var(--accent-gold)',
                    borderRadius: '2px',
                  }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Right Side Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
          {/* Search Icon */}
          <button
            onClick={onOpenSearch}
            aria-label="Search"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-gold)';
              e.currentTarget.style.color = 'var(--accent-gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.color = '#fff';
            }}
          >
            <Search size={18} />
          </button>

          {/* Admin Lock Shortcut */}
          <Link
            to="/admin"
            title="Admin Dashboard Portal"
            style={{
              background: 'rgba(229, 142, 53, 0.15)',
              border: '1px solid var(--accent-gold-border)',
              color: 'var(--accent-gold)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
            }}
          >
            <Lock size={16} />
          </Link>

          {/* Book Now Button */}
          <Link
            to="/booking"
            className="btn-primary"
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.78rem' }}
          >
            <CalendarCheck size={16} />
            <span>BOOK NOW</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle menu"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'none',
            }}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'rgba(13, 14, 18, 0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--accent-gold-border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.9)',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path + link.hash}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link);
              }}
              style={{
                textDecoration: 'none',
                color: isActive(link) ? 'var(--accent-gold)' : '#fff',
                fontSize: '1rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                padding: '0.5rem 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              {link.name}
            </a>
          ))}

          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: 'var(--accent-gold)',
              fontSize: '0.9rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
              paddingTop: '0.5rem',
            }}
          >
            <Lock size={16} /> ADMIN DASHBOARD LOGIN
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
