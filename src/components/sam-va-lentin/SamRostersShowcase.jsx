// src/components/sam-va-lentin/SamRostersShowcase.jsx
import { useState, useMemo } from 'react';
import { SAM_2027_ROSTERS, filterSamRosters } from '../../data/samVaLentin2027Rosters';

function getAlignmentLabel(alignment, t) {
  if (alignment === 'luz') return t.filterLuz.replace(/\s*\(\d+\)/, '');
  if (alignment === 'oscuridad') return t.filterOscuridad.replace(/\s*\(\d+\)/, '');
  return t.comodinBadge;
}

export default function SamRostersShowcase({ t }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedRoster, setSelectedRoster] = useState(null);

  const visibleRosters = useMemo(
    () => filterSamRosters(SAM_2027_ROSTERS, filter, search),
    [filter, search]
  );

  const filterButtons = [
    { id: 'all', label: t.filterAll },
    { id: 'luz', label: t.filterLuz },
    { id: 'oscuridad', label: t.filterOscuridad },
    { id: 'comodin', label: t.filterComodin }
  ];

  return (
    <section id="sam-rosters" className="sam-card">
      <h2 className="sam-section-title">🛡️ {t.rostersTitle}</h2>
      <p style={{ color: 'var(--sam-muted)', fontSize: '0.88rem', marginBottom: '14px' }}>
        {t.rostersSubtitle}
      </p>

      <div className="sam-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        {filterButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            className={filter === btn.id ? 'sam-btn-primary' : 'sam-btn-secondary'}
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
            onClick={() => setFilter(btn.id)}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t.searchPlaceholder}
        className="sam-no-print"
        style={{
          width: '100%',
          padding: '10px 14px',
          borderRadius: '10px',
          border: '1px solid rgba(224,179,65,0.3)',
          background: 'rgba(0,0,0,0.4)',
          color: 'var(--sam-text)',
          marginBottom: '16px',
          fontSize: '0.9rem'
        }}
      />

      {visibleRosters.length === 0 ? (
        <p style={{ color: 'var(--sam-muted)', fontSize: '0.88rem' }}>{t.noResults}</p>
      ) : (
        <div className="sam-roster-grid">
          {visibleRosters.map((item) => (
            <article key={item.id} className={`sam-roster-card ${item.alignment}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', fontWeight: 700 }}>
                <span style={{ color: 'var(--sam-gold)' }}>#{String(item.slotNumber).padStart(2, '0')}</span>
                <span>{getAlignmentLabel(item.alignment, t)}</span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                {item.teamName || `${getAlignmentLabel(item.alignment, t)} #${item.slotNumber}`}
              </div>

              {item.alignment === 'comodin' && !item.teamName && (
                <p style={{ fontSize: '0.78rem', color: 'var(--sam-muted)', margin: 0 }}>{t.comodinExplain}</p>
              )}

              {item.players?.length > 0 && (
                <div style={{ fontSize: '0.8rem', color: 'var(--sam-muted)' }}>{item.players.join(' & ')}</div>
              )}

              <div style={{ fontSize: '0.78rem', color: item.status === 'published' ? 'var(--sam-gold)' : 'var(--sam-muted)' }}>
                {item.status === 'published' ? `✅ ${t.statusPublished}` : `⏳ ${t.statusOpen}`}
              </div>

              {item.imageUrl && (
                <button
                  type="button"
                  className="sam-btn-secondary sam-no-print"
                  style={{ marginTop: '4px', padding: '6px 10px', fontSize: '0.8rem' }}
                  onClick={() => setSelectedRoster(item)}
                >
                  🔍 {t.viewListBtn}
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {selectedRoster && (
        <div
          onClick={() => setSelectedRoster(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.88)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px', width: '100%', textAlign: 'center' }}>
            <img
              src={selectedRoster.imageUrl}
              alt={selectedRoster.teamName}
              style={{ width: '100%', maxHeight: '82vh', objectFit: 'contain', borderRadius: '12px' }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
