// src/components/sam-va-lentin/SamDoublesInfographics.jsx

export default function SamDoublesInfographics({ t }) {
  return (
    <section id="sam-doubles" className="sam-card">
      <h2 className="sam-section-title">⚖️ {t.doublesTitle}</h2>
      <p style={{ color: 'var(--sam-muted)', fontSize: '0.88rem', marginBottom: '16px' }}>
        {t.doublesSubtitle}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
        {t.doublesCards.map((card) => (
          <article
            key={card.num}
            style={{
              background: 'linear-gradient(155deg, rgba(224,179,65,0.09), rgba(0,0,0,0.4))',
              border: '1px solid rgba(224,179,65,0.3)',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, color: 'var(--sam-gold)', fontSize: '1.05rem' }}>#{card.num}</span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '3px 8px', borderRadius: '999px', background: 'rgba(224,179,65,0.16)', color: 'var(--sam-gold)' }}>
                {card.badge}
              </span>
            </div>
            <h3 style={{ fontSize: '0.96rem', color: 'var(--sam-text)', margin: 0 }}>{card.title}</h3>
            <p style={{ fontSize: '0.83rem', color: 'var(--sam-text)', margin: 0 }}>{card.summary}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--sam-muted)', margin: 0, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px' }}>
              {card.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
