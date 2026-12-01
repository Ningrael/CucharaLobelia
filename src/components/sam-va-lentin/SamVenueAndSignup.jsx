// src/components/sam-va-lentin/SamVenueAndSignup.jsx
import { useState } from 'react';

const BASE = '/CucharaLobelia/sam-va-lentin-2027';

export default function SamVenueAndSignup({ t, config }) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(config.bizumPhoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (_) {
      setCopied(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      <article className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '1.1rem', margin: 0 }}>📝 {t.signupTitle}</h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>{t.signupIntro}</p>

        <div style={{ background: 'rgba(0,0,0,0.28)', borderRadius: '10px', padding: '12px', border: 'var(--border-glass)' }}>
          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--gold-primary)', fontSize: '0.92rem' }}>
            {t.step1Title}
          </div>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', margin: '4px 0' }}>{t.step1Price}</div>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>{t.step1Desc}</p>
          <button type="button" className="btn btn-small" style={{ marginTop: '10px' }} onClick={handleCopyPhone}>
            📋 {copied ? t.copiedPhoneMsg : t.copyPhoneBtn}
          </button>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.28)', borderRadius: '10px', padding: '12px', border: 'var(--border-glass)' }}>
          <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--gold-primary)', fontSize: '0.92rem' }}>
            {t.step2Title}
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.step2Desc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
            <a href={config.amonsulUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
              {t.amonsulBtn}
            </a>
            <a href={config.listBuilderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-small">
              {t.listBuilderBtn}
            </a>
          </div>
        </div>
      </article>

      <article className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '1.1rem', margin: 0 }}>📍 {t.venueTitle}</h2>
        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{t.venueName}</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', margin: 0 }}>{t.venueAddress}</p>
        <a
          href={config.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-small"
          style={{ alignSelf: 'flex-start' }}
        >
          🗺️ {t.venueMapsBtn}
        </a>

        <div style={{ marginTop: '6px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <img
            src={`${BASE}/qr-whatsapp.png`}
            alt={t.qrTitle}
            style={{ width: '96px', height: '96px', borderRadius: '10px', background: '#fff', padding: '4px' }}
          />
          <div style={{ flex: '1 1 180px' }}>
            <div style={{ fontFamily: 'var(--font-title)', fontWeight: 700, fontSize: '0.92rem', color: 'var(--gold-primary)' }}>
              {t.qrTitle}
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.qrDesc}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
