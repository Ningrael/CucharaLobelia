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
    <section id="sam-signup" className="sam-grid-2">
      <article className="sam-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="sam-section-title">📍 {t.venueTitle}</h2>
        <div style={{ fontWeight: 700, fontSize: '1rem' }}>{t.venueName}</div>
        <p style={{ color: 'var(--sam-muted)', fontSize: '0.9rem' }}>{t.venueAddress}</p>
        <a
          href={config.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sam-btn-primary sam-no-print"
          style={{ alignSelf: 'flex-start' }}
        >
          🗺️ {t.venueMapsBtn}
        </a>

        <div style={{ marginTop: '8px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <img
            src={`${BASE}/qr-whatsapp.png`}
            alt={t.qrTitle}
            style={{ width: '96px', height: '96px', borderRadius: '10px', background: '#fff', padding: '4px' }}
          />
          <div style={{ flex: '1 1 180px' }}>
            <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--sam-gold)' }}>{t.qrTitle}</div>
            <p style={{ fontSize: '0.82rem', color: 'var(--sam-muted)', marginTop: '4px' }}>{t.qrDesc}</p>
          </div>
        </div>
      </article>

      <article className="sam-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="sam-section-title">📝 {t.signupTitle}</h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--sam-muted)' }}>{t.signupIntro}</p>

        <div style={{ background: 'rgba(0,0,0,0.32)', borderRadius: '12px', padding: '12px', border: '1px solid rgba(224,179,65,0.22)' }}>
          <div style={{ fontWeight: 700, color: 'var(--sam-gold)', fontSize: '0.94rem' }}>{t.step1Title}</div>
          <div style={{ fontWeight: 700, fontSize: '0.86rem', margin: '4px 0' }}>{t.step1Price}</div>
          <p style={{ fontSize: '0.82rem', color: 'var(--sam-muted)' }}>{t.step1Desc}</p>
          <button type="button" className="sam-btn-secondary sam-no-print" style={{ marginTop: '8px' }} onClick={handleCopyPhone}>
            📋 {copied ? t.copiedPhoneMsg : t.copyPhoneBtn}
          </button>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.32)', borderRadius: '12px', padding: '12px', border: '1px solid rgba(224,179,65,0.22)' }}>
          <div style={{ fontWeight: 700, color: 'var(--sam-gold)', fontSize: '0.94rem' }}>{t.step2Title}</div>
          <p style={{ fontSize: '0.82rem', color: 'var(--sam-muted)', marginTop: '4px' }}>{t.step2Desc}</p>
          <div className="sam-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            <a href={config.amonsulUrl} target="_blank" rel="noopener noreferrer" className="sam-btn-primary">
              {t.amonsulBtn}
            </a>
            <a href={config.listBuilderUrl} target="_blank" rel="noopener noreferrer" className="sam-btn-secondary">
              {t.listBuilderBtn}
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
