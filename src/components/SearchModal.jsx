import React, { useState } from 'react';
import { Search, X, ChevronRight, BedDouble, Utensils, PartyPopper } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, onSelectResult }) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const searchableData = [
    { title: 'Deluxe Golden Suite', category: 'Rooms', icon: BedDouble, href: '#services' },
    { title: 'Executive King Room', category: 'Rooms', icon: BedDouble, href: '#services' },
    { title: 'Gourmet Dining Experience', category: 'Restaurant', icon: Utensils, href: '#restaurant' },
    { title: 'Chef Special Menu', category: 'Restaurant', icon: Utensils, href: '#restaurant' },
    { title: 'Grand Golden Ballroom', category: 'Banquet', icon: PartyPopper, href: '#banquet' },
    { title: 'Royal Celebration Suite', category: 'Banquet', icon: PartyPopper, href: '#banquet' },
    { title: 'Concierge & Valet Service', category: 'Amenities', icon: BedDouble, href: '#about' },
  ];

  const results = searchTerm.trim() === ''
    ? searchableData
    : searchableData.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '650px',
          backgroundColor: '#13151b',
          border: '1px solid var(--accent-gold-border)',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 25px 50px rgba(0,0,0,0.9)',
        }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--accent-gold)' }}>
            SEARCH HOTEL GOLDEN IN
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              padding: '0.2rem',
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Input Field */}
        <div
          style={{
            position: 'relative',
            marginBottom: '1.5rem',
          }}
        >
          <Search
            size={20}
            color="var(--accent-gold)"
            style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search rooms, dining, banquet halls, amenities..."
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3.2rem',
              backgroundColor: '#0a0b0d',
              border: '1px solid var(--border-medium)',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none',
            }}
          />
        </div>

        {/* Search Results List */}
        <div style={{ maxHeight: '320px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {results.length > 0 ? (
            results.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  onClick={() => {
                    onClose();
                    const el = document.querySelector(item.href);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.2rem',
                    backgroundColor: '#0a0b0d',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-gold)';
                    e.currentTarget.style.backgroundColor = '#1a1d26';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.backgroundColor = '#0a0b0d';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <IconComp size={18} color="var(--accent-gold)" />
                    <div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff' }}>{item.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.category}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--accent-gold)" />
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              No matching search results found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
