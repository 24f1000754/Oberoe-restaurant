import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROOMS_DATA } from '../data/roomsData';
import { BedDouble, Users, ArrowRight, ShieldCheck, Wifi, Tv, Coffee, Sparkles, Filter, ChevronRight } from 'lucide-react';

export default function RoomsPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('DEFAULT');

  const categories = ['ALL', 'Suite', 'Executive', 'Presidential'];

  let filteredRooms = selectedCategory === 'ALL'
    ? ROOMS_DATA
    : ROOMS_DATA.filter((r) => r.category === selectedCategory);

  if (sortBy === 'PRICE_LOW') {
    filteredRooms = [...filteredRooms].sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (sortBy === 'PRICE_HIGH') {
    filteredRooms = [...filteredRooms].sort((a, b) => b.pricePerNight - a.pricePerNight);
  }

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '6rem' }}>
      {/* Rooms Hero Header */}
      <section
        style={{
          position: 'relative',
          padding: '5rem 0 3.5rem 0',
          background: 'linear-gradient(180deg, #12141a 0%, #0a0b0d 100%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-badge">LUXURY ACCOMMODATIONS</div>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: 700,
              marginBottom: '1rem',
              textTransform: 'uppercase',
            }}
          >
            Hotel Rooms & <span className="text-gradient-gold">Suites</span>
          </h1>
          <p
            style={{
              maxWidth: '680px',
              margin: '0 auto 2.5rem auto',
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
            }}
          >
            Designed with meticulous elegance, high-speed fiber amenities, plush cotton linens, and tranquil views for an unforgettable stay.
          </p>

          {/* Filter and Sorting Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.2rem',
              backgroundColor: '#13151b',
              padding: '0.85rem 1.5rem',
              borderRadius: '50px',
              border: '1px solid var(--border-medium)',
            }}
          >
            {/* Category Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', fontWeight: 700, letterSpacing: '0.1em', marginRight: '0.5rem' }}>
                CATEGORY:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    background: selectedCategory === cat ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.04)',
                    color: selectedCategory === cat ? '#000' : 'var(--text-secondary)',
                    border: selectedCategory === cat ? 'none' : '1px solid var(--border-subtle)',
                    padding: '0.4rem 1.1rem',
                    borderRadius: '30px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Select */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Filter size={16} color="var(--accent-gold)" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  backgroundColor: '#0a0b0d',
                  color: '#fff',
                  border: '1px solid var(--border-medium)',
                  padding: '0.4rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                <option value="DEFAULT">Featured Sort</option>
                <option value="PRICE_LOW">Price: Low to High</option>
                <option value="PRICE_HIGH">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Room Cards Grid */}
      <section style={{ padding: '4.5rem 0 6rem 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="card-luxury"
                style={{
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: '#13151b',
                  overflow: 'hidden',
                }}
              >
                {/* Top Image & Badge */}
                <div>
                  <div
                    className="img-container"
                    style={{
                      height: '240px',
                      borderRadius: '18px 18px 0 0',
                      position: 'relative',
                    }}
                  >
                    <img src={room.mainImage} alt={room.name} />
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        backgroundColor: 'rgba(10, 11, 13, 0.85)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid var(--accent-gold-border)',
                        padding: '0.35rem 0.9rem',
                        borderRadius: '30px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--accent-gold)',
                        letterSpacing: '0.12em',
                      }}
                    >
                      {room.tag}
                    </div>

                    {/* Price Badge Overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '1rem',
                        right: '1rem',
                        backgroundColor: 'rgba(19, 21, 27, 0.92)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid var(--accent-gold-border)',
                        padding: '0.4rem 1.1rem',
                        borderRadius: '20px',
                        textAlign: 'right',
                      }}
                    >
                      <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-gold)', fontFamily: 'var(--font-serif)' }}>
                        {room.currency}{room.pricePerNight}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginLeft: '4px' }}>/ night</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div style={{ padding: '1.75rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>{room.name}</h3>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.2rem' }}>
                      {room.shortDescription}
                    </p>

                    {/* Specs Row (Bed & Guests) */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.5rem',
                        marginBottom: '1.2rem',
                        paddingBottom: '1rem',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#d1d5db' }}>
                        <BedDouble size={16} color="var(--accent-gold)" />
                        <span>{room.bedType}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#d1d5db' }}>
                        <Users size={16} color="var(--accent-gold)" />
                        <span>{room.capacity}</span>
                      </div>
                    </div>

                    {/* Key Amenities Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                      {room.amenities.slice(0, 4).map((amenity, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.72rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            border: '1px solid var(--border-subtle)',
                            color: '#9ca3af',
                            padding: '0.25rem 0.65rem',
                            borderRadius: '12px',
                          }}
                        >
                          {amenity.name}
                        </span>
                      ))}
                      {room.amenities.length > 4 && (
                        <span style={{ fontSize: '0.72rem', color: 'var(--accent-gold)', padding: '0.25rem' }}>
                          +{room.amenities.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div
                  style={{
                    padding: '0 1.75rem 1.75rem 1.75rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.8rem',
                  }}
                >
                  <Link
                    to={`/rooms/${room.id}`}
                    className="btn-secondary"
                    style={{ padding: '0.75rem', fontSize: '0.75rem', justifyContent: 'center' }}
                  >
                    <span>VIEW DETAILS</span>
                  </Link>

                  <Link
                    to={`/booking?roomId=${room.id}`}
                    className="btn-primary"
                    style={{ padding: '0.75rem', fontSize: '0.75rem', justifyContent: 'center' }}
                  >
                    <span>BOOK NOW</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
