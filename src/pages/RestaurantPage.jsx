import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MENU_ITEMS } from '../data/menuData';
import {
  UtensilsCrossed,
  Sparkles,
  Clock,
  Wine,
  Flame,
  ChevronRight,
  MapPin,
  Phone,
  CalendarCheck,
  CheckCircle2,
  Award,
} from 'lucide-react';

export default function RestaurantPage() {
  const navigate = useNavigate();

  // Signature items (Recommended items)
  const signatureItems = MENU_ITEMS.filter((item) => item.isRecommended).slice(0, 4);

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '5.5rem' }}>
      {/* 1. RESTAURANT HERO (Maison Savour Style) */}
      <section
        style={{
          position: 'relative',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 0',
          overflow: 'hidden',
          background: '#0a0b0d',
        }}
      >
        {/* Background Image Container (Using real restaurant image) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("/assets/unnamed (1).jpg")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            transform: 'scale(1.02)',
            zIndex: 1,
          }}
        />

        {/* Gradient Overlay for Crisp Text Readability */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              linear-gradient(180deg, rgba(10, 11, 13, 0.8) 0%, rgba(10, 11, 13, 0.65) 50%, rgba(10, 11, 13, 0.95) 100%),
              radial-gradient(circle at center, transparent 20%, rgba(10, 11, 13, 0.8) 100%)
            `,
            zIndex: 2,
          }}
        />

        {/* Hero Content */}
        <div
          className="container"
          style={{
            position: 'relative',
            zIndex: 3,
            textAlign: 'center',
            maxWidth: '960px',
          }}
        >
          {/* Badge */}
          <div
            className="section-badge"
            style={{
              background: 'rgba(10, 11, 13, 0.75)',
              backdropFilter: 'blur(10px)',
              padding: '0.4rem 1.4rem',
              borderRadius: '50px',
              border: '1px solid var(--accent-gold-border)',
              marginBottom: '1.5rem',
            }}
          >
            🍽️ MULTI CUISINE RESTAURANT
          </div>

          {/* Title */}
          <h1
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              marginBottom: '1.2rem',
              textTransform: 'uppercase',
              color: '#ffffff',
            }}
          >
            Taste Crafted to <span className="text-gradient-gold">Perfection</span>
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              fontWeight: 500,
              fontStyle: 'italic',
              color: '#f3f4f6',
              marginBottom: '1.2rem',
            }}
          >
            "Crafting Exceptional Culinary Experiences, One Dish at a Time."
          </p>

          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
              color: '#d1d5db',
              maxWidth: '700px',
              margin: '0 auto 2.5rem auto',
              lineHeight: 1.7,
            }}
          >
            Located at Anjanpir chowk, Lalganj Road, Hajipur, Vaishali. Experience rich Indian tandoori specialties, authentic Chinese, aromatic dum biryanis, and decadent desserts.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', justifyContent: 'center', marginBottom: '3.5rem' }}>
            <Link to="/restaurant/reservation" className="btn-primary" style={{ padding: '1rem 2.4rem', fontSize: '0.9rem' }}>
              <UtensilsCrossed size={18} />
              <span>RESERVE A TABLE</span>
            </Link>

            <Link to="/restaurant/menu" className="btn-secondary" style={{ padding: '1rem 2.4rem', fontSize: '0.9rem' }}>
              <span>EXPLORE FULL MENU</span>
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Contact Bar */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              backgroundColor: 'rgba(19, 21, 27, 0.85)',
              backdropFilter: 'blur(12px)',
              padding: '0.85rem 2rem',
              borderRadius: '50px',
              border: '1px solid var(--border-medium)',
              fontSize: '0.88rem',
              color: '#e5e7eb',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={16} color="var(--accent-gold)" />
              <span>Anjanpir chowk, Lalganj Road, Hajipur</span>
            </div>
            <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border-medium)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Phone size={16} color="var(--accent-gold)" />
              <a href="tel:9122736111" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 700 }}>
                📞 9122736111
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESTAURANT INTRODUCTION */}
      <section style={{ padding: '6rem 0', backgroundColor: '#0f1116', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '4rem',
              alignItems: 'center',
            }}
          >
            {/* Text Side */}
            <div>
              <div className="section-badge">ABOUT OUR KITCHEN</div>
              <h2 className="section-title">
                Passion in <span className="text-gradient-gold">Every Plate</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                At Hotel Golden In Multi Cuisine Restaurant, we believe great food brings family and friends together. Our master chefs prepare each dish with passion using ground spices, pure ghee, and fresh daily ingredients to create unforgettable flavors.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                Whether you crave spicy TandooriKebabs, creamy Butter Chicken, fragrant Hyderabadi Dum Biryani, or savory Chinese noodles, our extensive menu caters to every palate in Hajipur, Vaishali.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.2rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                    100%
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Fresh Ingredients</div>
                </div>

                <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1rem' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                    7+
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Cuisine Varieties</div>
                </div>

                <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: '1rem' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                    4.9 ★
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Guest Rating</div>
                </div>
              </div>
            </div>

            {/* Real Restaurant Image Showcase */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.2rem',
              }}
            >
              <div
                className="img-container"
                style={{
                  height: '320px',
                  borderRadius: '18px',
                  border: '1px solid var(--accent-gold-border)',
                }}
              >
                <img src="/assets/unnamed.jpg" alt="Restaurant Interior Dining" />
              </div>

              <div
                className="img-container"
                style={{
                  height: '320px',
                  borderRadius: '18px',
                  border: '1px solid var(--border-subtle)',
                  marginTop: '2rem',
                }}
              >
                <img src="/assets/unnamed1.jpg" alt="Dining Ambiance & Table Service" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE COLLECTION (Directly Inspired by Maison Savour Reference) */}
      <section style={{ padding: '6rem 0', backgroundColor: '#0a0b0d', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-badge">CHEF'S FAVORITES</div>
            <h2 className="section-title">
              Signature <span className="text-gradient-gold">Collection</span>
            </h2>
            <p className="section-subtitle">
              Handpicked favorites from our menu, crafted with passion and designed to leave a lasting culinary impression.
            </p>
          </div>

          {/* 4 Signature Cards Grid (Maison Savour layout) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '2rem',
              marginBottom: '3.5rem',
            }}
          >
            {signatureItems.map((item) => (
              <div
                key={item.id}
                className="card-luxury"
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#13151b',
                  borderRadius: '20px',
                }}
              >
                <div>
                  {/* Image Container with Gold Badge */}
                  <div
                    className="img-container"
                    style={{
                      height: '210px',
                      borderRadius: '14px',
                      marginBottom: '1.2rem',
                      position: 'relative',
                    }}
                  >
                    <img src={item.image} alt={item.name} />

                    {/* Veg / Non-Veg Indicator */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '0.8rem',
                        left: '0.8rem',
                        width: '24px',
                        height: '24px',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(10, 11, 13, 0.9)',
                        border: item.isVeg ? '1.5px solid #10b981' : '1.5px solid #ef4444',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: item.isVeg ? '#10b981' : '#ef4444',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        top: '0.8rem',
                        right: '0.8rem',
                        backgroundColor: 'rgba(229, 142, 53, 0.9)',
                        color: '#000',
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        padding: '0.25rem 0.6rem',
                        borderRadius: '12px',
                        letterSpacing: '0.08em',
                      }}
                    >
                      SIGNATURE
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.4rem' }}>{item.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.2rem' }}>
                    {item.description}
                  </p>
                </div>

                {/* Price & Action Row */}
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
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.6rem',
                      fontWeight: 700,
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {item.currency}{item.price}
                  </span>

                  <Link
                    to="/restaurant/reservation"
                    className="btn-outline-gold"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.72rem' }}
                  >
                    RESERVE TABLE
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link to="/restaurant/menu" className="btn-primary" style={{ padding: '0.9rem 2.4rem' }}>
              <span>VIEW FULL MENU</span>
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. TABLE RESERVATION BANNER */}
      <section
        style={{
          padding: '6rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div
            className="card-luxury"
            style={{
              padding: '3.5rem 2rem',
              maxWidth: '850px',
              margin: '0 auto',
              backgroundColor: '#13151b',
              border: '1px solid var(--accent-gold-border)',
              borderRadius: '24px',
            }}
          >
            <div className="section-badge">TABLE RESERVATION</div>
            <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '1rem' }}>
              Book Your Table at <span className="text-gradient-gold">Hotel Golden In</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto 2rem auto' }}>
              Avoid wait times for weekend dinners, family gatherings, or romantic celebrations. Reserve your preferred seating in advance.
            </p>

            <Link to="/restaurant/reservation" className="btn-primary" style={{ padding: '1rem 2.6rem', fontSize: '0.92rem' }}>
              <CalendarCheck size={18} />
              <span>RESERVE A TABLE NOW</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
