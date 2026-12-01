// src/components/sam-va-lentin/SamDoublesInfographics.jsx

export default function SamDoublesInfographics({ t, scenariosUrl }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
      <div className="glass-card" style={{ padding: '16px' }}>
        <h2 style={{ fontSize: '1.15rem', marginBottom: '6px' }}>⚔️ {t.doublesTitle}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', margin: '0 0 12px' }}>
          {t.doublesSubtitle}
        </p>
        <a href={scenariosUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-small">
          🗺️ {t.doublesScenariosBtn}
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
        {t.doublesCards.map((card) => (
          <article key={card.num} className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-title)', fontWeight: 700, color: 'var(--gold-primary)', fontSize: '1rem' }}>
                #{card.num}
              </span>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '3px 8px', borderRadius: '999px', background: 'rgba(203, 161, 53, 0.16)', color: 'var(--gold-primary)', border: '1px solid rgba(203, 161, 53, 0.35)' }}>
                {card.badge}
              </span>
            </div>
            <h3 style={{ fontSize: '0.94rem', color: 'var(--gold-hover)', margin: 0 }}>{card.title}</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', margin: 0 }}>{card.summary}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px' }}>
              {card.detail}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
