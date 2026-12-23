import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../data/menuData';
import { Search, Utensils, Sparkles, Filter, ChevronRight, CalendarCheck } from 'lucide-react';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [dietaryFilter, setDietaryFilter] = useState('ALL'); // ALL, VEG, NON_VEG
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'ALL',
    'Starters',
    'Main Course',
    'Breads',
    'Rice & Biryani',
    'Chinese',
    'Desserts',
    'Beverages',
  ];

  // Filtering logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    const categoryMatch = activeCategory === 'ALL' || item.category === activeCategory;

    // Dietary match
    const dietaryMatch =
      dietaryFilter === 'ALL' ||
      (dietaryFilter === 'VEG' && item.isVeg) ||
      (dietaryFilter === 'NON_VEG' && !item.isVeg);

    // Search term match
    const searchMatch =
      searchTerm.trim() === '' ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return categoryMatch && dietaryMatch && searchMatch;
  });

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '5.5rem' }}>
      {/* Header Banner */}
      <section
        style={{
          padding: '4rem 0 3rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-badge">DIGITAL CULINARY MENU</div>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 700, textTransform: 'uppercase' }}>
            Multi Cuisine <span className="text-gradient-gold">Menu</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '650px', margin: '0 auto 2.5rem auto' }}>
            Hotel Golden In — Anjanpir chowk, Lalganj Road, Hajipur, Vaishali. Handcrafted appetizers, main courses, biryanis, and drinks.
          </p>

          {/* Search & Dietary Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.2rem',
              backgroundColor: '#13151b',
              padding: '1rem 1.5rem',
              borderRadius: '20px',
              border: '1px solid var(--border-medium)',
              marginBottom: '2rem',
            }}
          >
            {/* Search Input */}
            <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: '400px' }}>
              <Search
                size={18}
                color="var(--accent-gold)"
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search dishes by name or ingredients..."
                style={{
                  width: '100%',
                  padding: '0.65rem 1rem 0.65rem 2.8rem',
                  backgroundColor: '#0a0b0d',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
            </div>

            {/* Dietary Toggle (All / Veg Only / Non-Veg Only) */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setDietaryFilter('ALL')}
                style={{
                  background: dietaryFilter === 'ALL' ? 'var(--accent-gold)' : '#0a0b0d',
                  color: dietaryFilter === 'ALL' ? '#000' : 'var(--text-secondary)',
                  border: '1px solid var(--border-medium)',
                  padding: '0.45rem 1rem',
                  borderRadius: '15px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ALL DISHES
              </button>

              <button
                onClick={() => setDietaryFilter('VEG')}
                style={{
                  background: dietaryFilter === 'VEG' ? 'rgba(16, 185, 129, 0.2)' : '#0a0b0d',
                  color: dietaryFilter === 'VEG' ? '#10b981' : 'var(--text-secondary)',
                  border: dietaryFilter === 'VEG' ? '1px solid #10b981' : '1px solid var(--border-medium)',
                  padding: '0.45rem 1rem',
                  borderRadius: '15px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                🟢 VEG ONLY
              </button>

              <button
                onClick={() => setDietaryFilter('NON_VEG')}
                style={{
                  background: dietaryFilter === 'NON_VEG' ? 'rgba(239, 68, 68, 0.2)' : '#0a0b0d',
                  color: dietaryFilter === 'NON_VEG' ? '#ef4444' : 'var(--text-secondary)',
                  border: dietaryFilter === 'NON_VEG' ? '1px solid #ef4444' : '1px solid var(--border-medium)',
                  padding: '0.45rem 1rem',
                  borderRadius: '15px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                🔴 NON-VEG ONLY
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.65rem',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background: activeCategory === cat ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.04)',
                  color: activeCategory === cat ? '#000' : 'var(--text-secondary)',
                  border: activeCategory === cat ? 'none' : '1px solid var(--border-subtle)',
                  padding: '0.5rem 1.3rem',
                  borderRadius: '30px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Item Grid */}
      <section style={{ padding: '4rem 0 6rem 0' }}>
        <div className="container">
          {filteredItems.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
                gap: '2.5rem',
              }}
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="card-luxury"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: '#13151b',
                  }}
                >
                  <div>
                    {/* Dish Image Container */}
                    <div
                      className="img-container"
                      style={{
                        height: '210px',
                        borderRadius: '18px 18px 0 0',
                        position: 'relative',
                      }}
                    >
                      <img src={item.image} alt={item.name} />

                      {/* Veg / Non-Veg Indicator Dot */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '1rem',
                          left: '1rem',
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

                      {/* Recommended Badge */}
                      {item.isRecommended && (
                        <div
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            backgroundColor: 'rgba(229, 142, 53, 0.95)',
                            color: '#000',
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            padding: '0.3rem 0.7rem',
                            borderRadius: '20px',
                            letterSpacing: '0.1em',
                          }}
                        >
                          CHEF RECOMMEND
                        </div>
                      )}
                    </div>

                    {/* Dish Details */}
                    <div style={{ padding: '1.5rem' }}>
                      <div
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--accent-gold)',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          marginBottom: '0.3rem',
                        }}
                      >
                        {item.category}
                      </div>

                      <h3 style={{ fontSize: '1.35rem', color: '#fff', marginBottom: '0.5rem' }}>{item.name}</h3>

                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.2rem' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Price & Reserve CTA */}
                  <div
                    style={{
                      padding: '1.2rem 1.5rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: '#101217',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.7rem',
                          fontWeight: 700,
                          color: 'var(--accent-gold)',
                        }}
                      >
                        {item.currency}{item.price}
                      </span>
                    </div>

                    <Link
                      to="/restaurant/reservation"
                      className="btn-outline-gold"
                      style={{ padding: '0.55rem 1rem', fontSize: '0.75rem' }}
                    >
                      RESERVE TABLE
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
              <Utensils size={48} color="var(--accent-gold)" style={{ marginBottom: '1rem', opacity: 0.6 }} />
              <h3>No matching dishes found in our menu.</h3>
              <p>Try searching for a different item or clear your active filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
