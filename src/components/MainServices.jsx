import React from 'react';
import { BedDouble, Utensils, PartyPopper, ArrowRight, ChevronRight } from 'lucide-react';

export default function MainServices({ onOpenBooking }) {
  const services = [
    {
      id: 'hotel',
      title: 'HOTEL',
      subtitle: 'Comfortable rooms and hospitality',
      description: 'Experience tranquil elegance with our luxury rooms, high-speed amenities, and personalized room service.',
      cta: 'VIEW ROOMS',
      icon: BedDouble,
      image: '/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png',
      badge: 'STAY & RELAX',
      href: '#rooms-modal',
    },
    {
      id: 'restaurant',
      title: 'RESTAURANT',
      subtitle: 'Dining and culinary experiences',
      description: 'Indulge in authentic recipes, artisanal cocktails, and chef-curated seasonal specialties in a warm ambiance.',
      cta: 'EXPLORE RESTAURANT',
      icon: Utensils,
      image: '/assets/unnamed.jpg',
      badge: 'FINE DINING',
      href: '#restaurant',
    },
    {
      id: 'banquet',
      title: 'BANQUET',
      subtitle: 'Events, celebrations and gatherings',
      description: 'Host unforgettable weddings, grand receptions, corporate summits, and intimate private banquets.',
      cta: 'EXPLORE BANQUET',
      icon: PartyPopper,
      image: '/assets/unnamed (1).jpg',
      badge: 'CELEBRATIONS',
      href: '#banquet',
    },
  ];

  const handleCardClick = (service) => {
    if (service.id === 'hotel') {
      onOpenBooking('room');
    } else if (service.id === 'restaurant') {
      const el = document.querySelector('#restaurant');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (service.id === 'banquet') {
      const el = document.querySelector('#banquet');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0f1116',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">OUR CORE OFFERINGS</div>
          <h2 className="section-title">
            Tailored Experiences for <span className="text-gradient-gold">Every Guest</span>
          </h2>
          <p className="section-subtitle">
            Whether you are staying for business, dining with family, or celebrating a grand milestone, Hotel Golden In delivers exceptional service.
          </p>
        </div>

        {/* 3 Main Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2rem',
          }}
        >
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="card-luxury"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  minHeight: '440px',
                  padding: '2rem',
                  background: 'linear-gradient(180deg, #14161d 0%, #0d0e12 100%)',
                }}
              >
                <div>
                  {/* Top Image Preview Container */}
                  <div
                    className="img-container"
                    style={{
                      height: '200px',
                      marginBottom: '1.5rem',
                      position: 'relative',
                    }}
                  >
                    <img src={service.image} alt={service.title} />
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: 'rgba(10, 11, 13, 0.85)',
                        backdropFilter: 'blur(8px)',
                        padding: '0.35rem 0.9rem',
                        borderRadius: '30px',
                        border: '1px solid var(--accent-gold-border)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.15em',
                        color: 'var(--accent-gold)',
                      }}
                    >
                      {service.badge}
                    </div>
                  </div>

                  {/* Card Title & Icon */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '0.6rem',
                    }}
                  >
                    <div
                      style={{
                        color: 'var(--accent-gold)',
                        backgroundColor: 'rgba(229, 142, 53, 0.1)',
                        padding: '0.5rem',
                        borderRadius: '10px',
                        display: 'flex',
                      }}
                    >
                      <IconComponent size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.6rem', letterSpacing: '0.05em' }}>{service.title}</h3>
                  </div>

                  {/* Subtitle */}
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      color: 'var(--accent-gold)',
                      fontWeight: 500,
                      marginBottom: '0.8rem',
                    }}
                  >
                    {service.subtitle}
                  </p>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '2rem',
                    }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Bottom CTA Button */}
                <button
                  onClick={() => handleCardClick(service)}
                  className="btn-outline-gold"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    justifyContent: 'center',
                  }}
                >
                  <span>{service.cta}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
