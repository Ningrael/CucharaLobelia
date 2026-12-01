// src/components/sam-va-lentin/SamRulesTabs.jsx
import { useState } from 'react';

export default function SamRulesTabs({ t, scenariosUrl }) {
  const [openId, setOpenId] = useState(t.rulesSections[0]?.id || 'listas');

  return (
    <section id="sam-rules" className="sam-card">
      <h2 className="sam-section-title">📜 {t.rulesTitle}</h2>

      <div className="sam-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
        {t.rulesSections.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={openId === sec.id ? 'sam-btn-primary' : 'sam-btn-secondary'}
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
            onClick={() => setOpenId(sec.id)}
          >
            {sec.title}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {t.rulesSections.map((sec) => {
          const isVisible = openId === sec.id;
          return (
            <div
              key={sec.id}
              style={{
                display: isVisible ? 'block' : 'none',
                background: 'rgba(0,0,0,0.28)',
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(255,255,255,0.08)'
              }}
            >
              <h3 style={{ color: 'var(--sam-gold)', fontSize: '1rem', marginBottom: '8px' }}>{sec.title}</h3>
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.88rem' }}>
                {sec.items.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
              {sec.ctaLabel && (
                <a
                  href={scenariosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sam-btn-secondary sam-no-print"
                  style={{ marginTop: '12px' }}
                >
                  🗺️ {sec.ctaLabel}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
