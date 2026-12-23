import React from 'react';
import { X, ZoomIn } from 'lucide-react';

export default function ImageLightboxModal({ isOpen, onClose, image }) {
  if (!isOpen || !image) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2000 }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '90vw',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '-2.5rem',
            right: 0,
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          <X size={24} /> CLOSE
        </button>

        <img
          src={image.src}
          alt={image.title}
          style={{
            maxWidth: '100%',
            maxHeight: '80vh',
            borderRadius: '16px',
            border: '1px solid var(--accent-gold-border)',
            objectFit: 'contain',
            boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
          }}
        />

        <div
          style={{
            marginTop: '1.25rem',
            textAlign: 'center',
            backgroundColor: 'rgba(10, 11, 13, 0.85)',
            backdropFilter: 'blur(10px)',
            padding: '0.8rem 2rem',
            borderRadius: '30px',
            border: '1px solid var(--border-medium)',
          }}
        >
          <h4 style={{ fontSize: '1.2rem', color: '#fff', fontFamily: 'var(--font-serif)' }}>{image.title}</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', letterSpacing: '0.1em' }}>{image.subtitle || image.category}</p>
        </div>
      </div>
    </div>
  );
}
