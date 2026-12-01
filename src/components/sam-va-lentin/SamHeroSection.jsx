// src/components/sam-va-lentin/SamHeroSection.jsx
import { useState } from 'react';
import Modal from '../Modal';

const BASE = '/CucharaLobelia/sam-va-lentin-2027';

export default function SamHeroSection({ t, onNavigate }) {
  const [isFlyerOpen, setIsFlyerOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      {/* Cabecera limpia con el Logo Redondo Opción A transparente */}
      <div className="sam-hero-logo-wrap">
        <img
          src={`${BASE}/logo-sam-anillo.png`}
          alt={t.heroTitle}
          className="sam-hero-logo-img"
        />
        <h1 style={{ fontSize: 'clamp(1.25rem, 4.2vw, 1.75rem)', margin: 0, lineHeight: 1.2 }}>
          {t.heroTitle}
        </h1>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
          {t.heroSubtitle}
        </p>
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          {t.heroMeta}
        </p>
      </div>

      {/* 4 Tarjetas Grandes de Acceso (mismo patrón que Home de Lobelia) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', width: '100%' }}>
        {t.homeCards.map((card) => (
          <div
            key={card.id}
            onClick={() => onNavigate(card.id)}
            className="hero-card-highlight"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigate(card.id);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 18px',
              borderRadius: '16px',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 0 6px var(--gold-glow))' }}>
                {card.icon}
              </span>
              <div>
                <h4 style={{ margin: 0, fontSize: '0.98rem', color: 'var(--gold-primary)', fontFamily: 'var(--font-title)' }}>
                  {card.title}
                </h4>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  {card.desc}
                </span>
              </div>
            </div>
            <span style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', paddingLeft: '8px' }}>
              ➔
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-small"
        onClick={() => setIsFlyerOpen(true)}
        style={{ alignSelf: 'center', marginTop: '4px' }}
      >
        🖼️ {t.viewFlyer}
      </button>

      {/* Tarjeta separada al pie para acceder a la App Principal */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '14px', marginTop: '4px' }}>
        <a
          href="/CucharaLobelia/"
          className="glass-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            textDecoration: 'none',
            border: '1px solid rgba(203, 161, 53, 0.35)',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.6rem' }}>🎲</span>
            <div>
              <div style={{ fontFamily: 'var(--font-title)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--gold-primary)' }}>
                {t.appCardTitle}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {t.appCardDesc}
              </div>
            </div>
          </div>
          <span style={{ color: 'var(--gold-primary)', fontSize: '1.15rem', fontWeight: 'bold' }}>➔</span>
        </a>
      </div>

      <Modal isOpen={isFlyerOpen} onClose={() => setIsFlyerOpen(false)} title={t.heroTitle}>
        <div style={{ textAlign: 'center' }}>
          <img
            src={`${BASE}/flyer-2027.jpg`}
            alt={t.heroTitle}
            style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '10px' }}
          />
        </div>
      </Modal>
    </div>
  );
}
