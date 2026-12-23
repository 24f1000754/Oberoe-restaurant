import React, { useState } from 'react';
import { Maximize2, Camera } from 'lucide-react';

export default function GalleryPreview({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const galleryImages = [
    {
      id: 1,
      src: '/assets/ChatGPT Image Sep 8, 2026, 07_31_56 PM.png',
      title: 'Grand Exterior & Entrance',
      category: 'EXTERIOR',
      subtitle: 'Hotel Frontage & Night Illuminations',
    },
    {
      id: 2,
      src: '/assets/unnamed.jpg',
      title: 'Fine Dining Restaurant',
      category: 'RESTAURANT',
      subtitle: 'Gourmet Cuisine & Intimate Tables',
    },
    {
      id: 3,
      src: '/assets/unnamed (1).jpg',
      title: 'Luxury Restaurant Atmosphere',
      category: 'RESTAURANT',
      subtitle: 'Premium Hospitality & Ambiance',
    },
    {
      id: 4,
      src: '/assets/unnamed1.jpg',
      title: 'Cocktail & Lounge Bar',
      category: 'LOUNGE',
      subtitle: 'Signature Beverages & Relaxation',
    },
  ];

  const categories = ['ALL', 'EXTERIOR', 'RESTAURANT', 'LOUNGE'];

  const filteredImages =
    activeCategory === 'ALL'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section
      id="gallery"
      style={{
        padding: '7rem 0',
        backgroundColor: '#0a0b0d',
        position: 'relative',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-badge">VISUAL SHOWCASE</div>
          <h2 className="section-title">
            Explore Hotel Golden In <span className="text-gradient-gold">Gallery</span>
          </h2>
          <p className="section-subtitle">
            Take a visual tour through our luxury facade, fine dining restaurant, and welcoming ambiance.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.5rem',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: activeCategory === cat ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.04)',
                  color: activeCategory === cat ? '#000' : 'var(--text-secondary)',
                  border: activeCategory === cat ? 'none' : '1px solid var(--border-medium)',
                  padding: '0.5rem 1.4rem',
                  borderRadius: '30px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => onOpenLightbox(img)}
              className="img-container"
              style={{
                height: '320px',
                borderRadius: '16px',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <img src={img.src} alt={img.title} />

              {/* Hover Overlay with Caption & Zoom Icon */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 40%, rgba(10, 11, 13, 0.95) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.5rem',
                  transition: 'var(--transition-normal)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--accent-gold)',
                        letterSpacing: '0.15em',
                      }}
                    >
                      {img.category}
                    </span>
                    <h4 style={{ fontSize: '1.25rem', color: '#fff', marginTop: '2px' }}>{img.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{img.subtitle}</p>
                  </div>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(229, 142, 53, 0.2)',
                      border: '1px solid var(--accent-gold-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-gold)',
                    }}
                  >
                    <Maximize2 size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
