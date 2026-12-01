// src/components/sam-va-lentin/SamHeroSection.jsx
import { useState } from 'react';

const BASE = '/CucharaLobelia/sam-va-lentin-2027';

export default function SamHeroSection({ t, onPrintPdf }) {
  const [showFlyer, setShowFlyer] = useState(false);

  return (
    <section id="sam-info" className="sam-hero">
      <div className="sam-hero-bg" />
      <div className="sam-hero-content">
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.14em', color: 'var(--sam-gold)', fontWeight: 700 }}>
          {t.heroEyebrow}
        </span>

        <img
          src={`${BASE}/sam-portrait.png`}
          alt="Sam Va Lentín"
          className="sam-hero-portrait"
        />

        <h1 className="sam-title-epic">{t.heroTitle}</h1>
        <p style={{ color: 'var(--sam-text)', fontSize: '1rem', fontWeight: 500 }}>
          {t.heroSubtitle}
        </p>
        <p style={{ color: 'var(--sam-muted)', fontSize: '0.88rem', fontStyle: 'italic', maxWidth: '580px' }}>
          {t.heroQuote}
        </p>

        <div className="sam-stats-grid">
          {t.quickStats.map((stat) => (
            <div key={stat.label} className="sam-stat-box">
              <div style={{ fontSize: '1.15rem' }}>{stat.icon}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--sam-muted)' }}>{stat.label}</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--sam-gold)' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="sam-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '6px' }}>
          <a href="#sam-signup" className="sam-btn-primary">{t.ctaSignup}</a>
          <a href="#sam-rosters" className="sam-btn-secondary">{t.ctaRosters}</a>
          <button type="button" className="sam-btn-secondary" onClick={onPrintPdf}>
            🖨️ {t.ctaPdf}
          </button>
          <button type="button" className="sam-btn-secondary" onClick={() => setShowFlyer((v) => !v)}>
            🖼️ {showFlyer ? t.hideFlyer : t.viewFlyer}
          </button>
        </div>

        {showFlyer && (
          <div style={{ marginTop: '12px', maxWidth: '460px', width: '100%' }}>
            <img
              src={`${BASE}/flyer-2027.jpg`}
              alt={t.heroTitle}
              style={{ width: '100%', borderRadius: '14px', border: '1px solid var(--sam-gold)' }}
            />
          </div>
        )}
      </div>

      <div style={{ position: 'relative', zIndex: 1, marginTop: '24px', textAlign: 'left', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '18px' }}>
        <h2 className="sam-section-title" style={{ fontSize: '1.1rem' }}>⏱️ {t.scheduleTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
          {t.schedule.map((slot) => (
            <div key={slot.time} style={{ background: 'rgba(0,0,0,0.3)', padding: '8px 12px', borderRadius: '10px', borderLeft: '3px solid var(--sam-gold)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--sam-gold)' }}>{slot.time}</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--sam-text)' }}>{slot.title}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: '0.76rem', color: 'var(--sam-muted)', marginTop: '8px' }}>{t.scheduleNote}</p>
      </div>
    </section>
  );
}
