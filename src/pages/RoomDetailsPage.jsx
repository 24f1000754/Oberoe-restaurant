import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ROOMS_DATA } from '../data/roomsData';
import {
  BedDouble,
  Users,
  Maximize,
  CheckCircle2,
  CalendarCheck,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Sparkles,
  Wifi,
  Tv,
  Coffee,
  Wind,
  Shield,
  Wine,
  Bath,
  Briefcase,
  VolumeX,
  UserCheck,
  Car,
  Utensils,
} from 'lucide-react';

const ICON_MAP = {
  Wifi,
  Tv,
  Clock,
  Coffee,
  Wind,
  Shield,
  Wine,
  Bath,
  Briefcase,
  VolumeX,
  UserCheck,
  Car,
  Utensils,
  Users,
};

export default function RoomDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const room = ROOMS_DATA.find((r) => r.id === id) || ROOMS_DATA[0];
  const [selectedImage, setSelectedImage] = useState(room.mainImage);

  return (
    <div style={{ backgroundColor: '#0a0b0d', color: '#ffffff', minHeight: '100vh', paddingTop: '6rem' }}>
      {/* Breadcrumb Header */}
      <div
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: '#0d0e12',
          padding: '1rem 0',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link
            to="/rooms"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--accent-gold)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={16} /> BACK TO ALL ROOMS
          </Link>

          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Rooms / <span style={{ color: '#fff' }}>{room.name}</span>
          </span>
        </div>
      </div>

      {/* Main Content Layout */}
      <section style={{ padding: '3.5rem 0 6rem 0' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3.5rem',
              alignItems: 'start',
            }}
          >
            {/* Left Column: Image Gallery Showcase */}
            <div>
              {/* Large Main Display Image */}
              <div
                className="img-container"
                style={{
                  height: '440px',
                  borderRadius: '20px',
                  border: '1px solid var(--accent-gold-border)',
                  marginBottom: '1.25rem',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                }}
              >
                <img src={selectedImage} alt={room.name} />
              </div>

              {/* Gallery Thumbnails Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.85rem' }}>
                {room.galleryImages.map((imgSrc, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(imgSrc)}
                    style={{
                      height: '90px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: selectedImage === imgSrc ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)',
                      opacity: selectedImage === imgSrc ? 1 : 0.6,
                      transition: 'var(--transition-fast)',
                    }}
                  >
                    <img src={imgSrc} alt={`${room.name} ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Room Details & Booking Action Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'rgba(229, 142, 53, 0.15)',
                    border: '1px solid var(--accent-gold-border)',
                    padding: '0.35rem 0.9rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--accent-gold)',
                    marginBottom: '1rem',
                  }}
                >
                  <Sparkles size={14} /> {room.tag}
                </div>

                <h1
                  style={{
                    fontSize: 'clamp(2.2rem, 3.5vw, 3rem)',
                    fontWeight: 700,
                    lineHeight: 1.15,
                    marginBottom: '0.8rem',
                  }}
                >
                  {room.name}
                </h1>

                {/* Price Display */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.5rem',
                    marginBottom: '1.5rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '2.5rem',
                      fontWeight: 700,
                      color: 'var(--accent-gold)',
                    }}
                  >
                    {room.currency}{room.pricePerNight}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>per night</span>

                  <span
                    style={{
                      marginLeft: 'auto',
                      fontSize: '0.78rem',
                      color: '#10b981',
                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '15px',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                    }}
                  >
                    <CheckCircle2 size={14} /> {room.availabilityStatus}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '0.98rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    marginBottom: '2rem',
                  }}
                >
                  {room.fullDescription}
                </p>
              </div>

              {/* Room Specifications Card */}
              <div
                className="card-luxury"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1rem',
                  padding: '1.5rem',
                  backgroundColor: '#13151b',
                  textAlign: 'center',
                }}
              >
                <div>
                  <BedDouble size={22} color="var(--accent-gold)" style={{ marginBottom: '0.3rem' }} />
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>BED TYPE</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>{room.bedType}</div>
                </div>

                <div style={{ borderLeft: '1px solid var(--border-subtle)', borderRight: '1px solid var(--border-subtle)' }}>
                  <Users size={22} color="var(--accent-gold)" style={{ marginBottom: '0.3rem' }} />
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>CAPACITY</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>{room.capacity}</div>
                </div>

                <div>
                  <Maximize size={22} color="var(--accent-gold)" style={{ marginBottom: '0.3rem' }} />
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>ROOM SIZE</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff' }}>{room.sizeSqFt} sq ft</div>
                </div>
              </div>

              {/* Comprehensive Amenities List */}
              <div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem', color: '#fff' }}>Room Amenities & Privileges</h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.85rem',
                  }}
                >
                  {room.amenities.map((amenity, idx) => {
                    const IconComp = ICON_MAP[amenity.icon] || ShieldCheck;
                    return (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          backgroundColor: '#13151b',
                          padding: '0.8rem 1rem',
                          borderRadius: '12px',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <IconComp size={18} color="var(--accent-gold)" />
                        <span style={{ fontSize: '0.85rem', color: '#d1d5db', fontWeight: 500 }}>{amenity.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct Booking Panel Action */}
              <div
                className="card-luxury"
                style={{
                  padding: '2rem',
                  backgroundColor: 'linear-gradient(135deg, #181a23 0%, #11131a 100%)',
                  border: '1px solid var(--accent-gold-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', color: '#fff' }}>Ready to Reserve?</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Instant confirmation with zero booking fees.</p>
                  </div>
                  <CalendarCheck size={28} color="var(--accent-gold)" />
                </div>

                <Link
                  to={`/booking?roomId=${room.id}`}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '1rem',
                    fontSize: '0.9rem',
                  }}
                >
                  <span>BOOK THIS ROOM NOW</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
